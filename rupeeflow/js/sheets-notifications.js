async function pingAppsScript(scriptUrl) {
  const url = `${scriptUrl.trim()}?action=ping`;
  const res = await fetch(url, { method: 'GET', redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

async function pullStateFromSheet(scriptUrl) {
  const url = `${scriptUrl.trim()}?action=getState`;
  const res = await fetch(url, { method: 'GET', redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

async function pushStateToSheet(scriptUrl, state) {
  const res = await fetch(scriptUrl.trim(), {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'syncState', state }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

function isNotificationSupported() {
  return typeof window !== 'undefined' && 'Notification' in window;
}

function getNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

async function requestBrowserNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

function sendBrowserNotification(title, body) {
  if (!isNotificationSupported()) return false;
  if (Notification.permission !== 'granted') return false;
  try {
    new Notification(title, {
      body,
      tag: `rupeeflow-${Date.now()}`,
    });
    return true;
  } catch {
    return false;
  }
}

async function loginWithSheet(scriptUrl, username, password) {
  const res = await fetch(scriptUrl.trim(), {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'login', username, password }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}
