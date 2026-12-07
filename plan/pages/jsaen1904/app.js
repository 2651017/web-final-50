
/* 페이지: 플러스원(pages/내아이디/index.html)   만든 사람: 이름(GitHub 아이디)
   맡은 기능: 플러스원 페이지(쓰는 API: API 이름, 키 이름)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 없음 / 있으면 내 사이트 README.md의 생성형 AI 사용 내역에 */

// app.js : 키가 필요한 API를 불러와 결과 칸에 넣기(4단계). 주석을 따라 여러분이 채웁니다
async function loadPlusOne() {
  const result = document.getElementById("result");
  const key = getKey("DATA_GO_KR_KEY");   // 내 폴더 keys.js의 키(내 API의 키 이름으로 바꿈. 대문자와 밑줄, _KEY로 끝냄)
  if (key === "") {
    setState(result, "error", "이 폴더의 keys.js에 DATA_GO_KR_KEY가 없습니다");
    return;
  }
  setState(result, "loading", "레시피를 불러오는 중입니다.");
  const url = "https://openapi.foodsafetykorea.go.kr/api/" + KEYS + "/COOKRCP01/JSON/1/5"
  try {
    const data = await fetchJSON(url);
    const items = data.response.body.items.item;
    if (!items || items.length === 0) {
      setState(result, "empty", "찾은 레시피가 없습니다.");
      return;
    }
    setState(result, "done", "");
    result.innerHTML = "<ul>" + items.map(s => `<li>${escapeHTML(s.title)}</li>`).join("") + "</ul>";
    //setState(result, "empty", "아직 만들지 않았습니다(app.js의 4단계 주석을 따라 채웁니다).");   // 다 만들면 이 줄을 지움
  } catch (err) {
    setState(result, "error", "레시피를 불러오지 못했습니다(" + err.message + ")");
  }
}
 loadPlusOne();
