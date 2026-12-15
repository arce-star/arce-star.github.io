// Add one consistent, visible note to every page that asks for a user-supplied API key.
// Kept in a shared file so the sessionStorage policy is communicated the same way everywhere.
(() => {
  const NOTE = 'Key 仅保存在当前浏览器会话，关闭标签页后需重新输入。';
  const inputs = document.querySelectorAll('input[type="password"]');
  for (const input of inputs) {
    const signature = [input.id, input.name, input.className, input.placeholder].join(' ');
    if (!/api|key|sk-/i.test(signature)) continue;
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('spellcheck', 'false');
    if (!input.title) input.title = NOTE;
    else if (!input.title.includes('当前浏览器会话')) input.title += ' ' + NOTE;
    if (input.dataset.sessionNote) continue;
    input.dataset.sessionNote = '1';
    const note = document.createElement('small');
    note.textContent = NOTE;
    note.className = 'key-session-note';
    note.style.cssText = 'display:block;width:100%;font-size:11px;line-height:1.5;opacity:.75;margin-top:4px';
    input.insertAdjacentElement('afterend', note);
  }
})();
