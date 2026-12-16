// 확장 프로그램이 body 맨 앞이나 Next 메타데이터 바로 뒤에 삽입한 위젯은
// React가 서버에서 받은 첫 div로 오인한다. 하이드레이션 전에 기존 노드를 그대로 뒤로 옮긴다.
const widget = document.querySelector('body > div#open-incognito-widget[role="button"]');
if (widget?.nextElementSibling) {
  document.body.append(widget);
}
