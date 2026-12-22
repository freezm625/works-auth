(function () {
  var params = new URLSearchParams(window.location.search);
  var msg = document.getElementById('msg');
  var title = document.getElementById('title');

  if (params.get('error')) {
    title.textContent = '연결이 취소되었거나 실패했습니다';
    msg.textContent = '오류: ' + params.get('error') + '. 유자에게 다시 연결을 요청하세요.';
    return;
  }
  if (!params.get('code') || !params.get('state')) {
    msg.textContent = '연결 정보가 없습니다. 유자가 보낸 로그인 주소로 다시 시작하세요.';
    return;
  }

  msg.textContent = '네이버웍스 승인이 끝났습니다. 마지막 단계만 남았습니다.';
  var box = document.getElementById('url');
  box.value = window.location.href;
  document.getElementById('ok').hidden = false;

  document.getElementById('copy').addEventListener('click', function () {
    var done = function () {
      document.getElementById('copied').textContent = '복사했습니다. 유자 DM에 붙여넣으세요.';
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(box.value).then(done, function () {
        box.select(); document.execCommand('copy'); done();
      });
    } else {
      box.select(); document.execCommand('copy'); done();
    }
  });
})();
