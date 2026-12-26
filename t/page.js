// The invite page of a 친구 식탁. The code stands after the # of the link, so it is never sent to a server; nothing
// is stored or measured here. Only a code of the app's own shape is shown, and only as text.
(function () {
  'use strict';
  // the App Store address once the iPhone app is public (docs/post-launch.md); empty = "준비 중"
  var IOS = '';
  var $ = function (id) { return document.getElementById(id); };
  var noCode = $('how').textContent;

  function show() {
    var m = /^#([23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{6})$/.exec(location.hash.toUpperCase());
    $('card').hidden = !m;
    $('code').textContent = m ? m[1] : '';
    $('copy').textContent = '복사';
    $('how').textContent = m ? '앱의 그룹 탭 › 코드로 앉기에 넣어 주세요.' : noCode;
  }

  // in-app browsers may refuse the clipboard API: then the old way, then the selected text to copy by hand
  function select() {
    var r = document.createRange();
    r.selectNodeContents($('code'));
    var s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }
  function done(ok) {
    if (ok) getSelection().removeAllRanges();
    $('copy').textContent = ok ? '복사됨' : '복사';
    $('how').textContent = ok
      ? '코드를 복사했어요. 앱의 그룹 탭 › 코드로 앉기에 붙여 넣어 주세요.'
      : '코드를 길게 눌러 복사해 주세요.';
  }
  function byHand() {
    var ok = false;
    select();
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    done(ok);
  }
  $('copy').addEventListener('click', function () {
    if (!navigator.clipboard) return byHand();
    navigator.clipboard.writeText($('code').textContent).then(function () { done(true); }, byHand);
  });

  var apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (apple) {
    if (IOS) $('store').href = IOS;
    $('store').hidden = !IOS;
    $('ios').hidden = !!IOS;
  }
  addEventListener('hashchange', show);
  show();
})();
