const $ = (id) => document.getElementById(id);

let currentTabId = null;

function shortGpu(raw) {
  if (!raw || raw === '-') return '未知显卡';
  return raw
    .replace(/^ANGLE\s*\([^,]+,\s*/i, '')
    .replace(/\s*\([^)]*Direct3D[^)]*\).*$/i, '')
    .replace(/\s*\(0x[0-9a-f]+\).*$/i, '')
    .trim();
}

function renderStatus(status) {
  const card = $('playerStatus');
  const toggleBtn = $('toggleFg');
  const metrics = $('liveMetrics');

  if (status === undefined) {
    card.dataset.state = 'idle';
    $('state').textContent = '正在检测当前标签页…';
    $('stateHint').textContent = '仅在 B 站播放页可用';
    toggleBtn.disabled = true;
    metrics.hidden = true;
    return;
  }

  if (!status) {
    card.dataset.state = 'idle';
    $('state').textContent = '当前页未激活';
    $('stateHint').textContent = '请打开 bilibili.com 视频播放页';
    toggleBtn.disabled = true;
    toggleBtn.textContent = '开启插帧';
    toggleBtn.classList.remove('is-stop');
    metrics.hidden = true;
    $('details').hidden = true;
    $('gpuNotice').hidden = true;
    return;
  }

  if (status.blocked) {
    card.dataset.state = 'warning';
    $('state').textContent = '页面策略拦截了 WebAssembly';
    $('stateHint').textContent = '请刷新或更换视频页后重试';
    toggleBtn.disabled = true;
    metrics.hidden = true;
  } else if (!status.hasAdapter) {
    card.dataset.state = 'warning';
    $('state').textContent = '未检测到 WebGPU 显卡';
    $('stateHint').textContent = '请使用新版 Chrome / Edge 并开启硬件加速';
    toggleBtn.disabled = true;
    metrics.hidden = true;
  } else if (status.running) {
    card.dataset.state = 'running';
    $('state').textContent = 'AI 插帧运行中';
    $('stateHint').textContent = '已独立渲染视频层，弹幕与字幕保持锐利';
    toggleBtn.disabled = false;
    toggleBtn.textContent = '关闭插帧';
    toggleBtn.classList.add('is-stop');
    metrics.hidden = false;
    const fpsText = status.sourceHz && status.fps
      ? `${status.sourceHz} → ${status.fps} fps`
      : status.fps ? `${status.fps} fps` : '计算中…';
    $('outFps').textContent = fpsText;
    $('midMs').textContent = status.loadPct != null ? `负载 ${status.loadPct}%` : '-';
  } else {
    card.dataset.state = 'idle';
    $('state').textContent = status.hasVideo ? '已就绪 · 未开启' : '未检测到标准视频流';
    $('stateHint').textContent = status.hasVideo
      ? '点击右侧按钮或播放器底栏「插帧」开启'
      : '若使用软解播放器，请在 B 站设置关闭软解';
    toggleBtn.disabled = !status.hasVideo;
    toggleBtn.textContent = '开启插帧';
    toggleBtn.classList.remove('is-stop');
    metrics.hidden = true;
  }

  $('details').hidden = !status.hasAdapter;
  $('gpuNotice').hidden = !status.hasAdapter || !status.integrated;
  if (status.hasAdapter) {
    $('gpu').textContent = shortGpu(status.gpu);
  }
}

function showHelp(open) {
  $('status').hidden = open;
  $('help').hidden = !open;
  $('openHelp').hidden = open;
  $('closeHelp').hidden = !open;
  $('tabHelp').setAttribute('aria-expanded', String(open));
}

$('tabHelp').onclick = () => showHelp($('help').hidden);
$('showGpuHelp').onclick = () => {
  showHelp(true);
  $('gpuHelp').open = true;
};

$('fullSettings').onclick = async () => {
  try {
    await chrome.runtime.openOptionsPage();
    window.close();
  } catch { /* ignore */ }
};

$('toggleFg').onclick = async () => {
  if (currentTabId == null) return;
  $('toggleFg').disabled = true;
  try {
    await chrome.tabs.sendMessage(currentTabId, { type: 'fcToggle' });
    const status = await chrome.tabs.sendMessage(currentTabId, { type: 'fcStatus' }).catch(() => null);
    renderStatus(status);
  } catch {
    renderStatus(null);
  }
};

async function refreshLoop() {
  if (currentTabId == null) return;
  let status = null;
  try {
    status = await chrome.tabs.sendMessage(currentTabId, { type: 'fcStatus' }) ?? null;
  } catch {
    status = null;
  }
  renderStatus(status);
  setTimeout(refreshLoop, 1000);
}

(async () => {
  $('ver').textContent = 'v' + chrome.runtime.getManifest().version;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id == null) {
    renderStatus(null);
    return;
  }
  currentTabId = tab.id;
  refreshLoop();
})();
