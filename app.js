const L = { search: '', hash: '', origin: '', replace: u => go(u, 'replaceState'), reload: () => go(cur), set href(u) { go(u); } }; let cur = '/';
const PAGES = {"index":"\n<section class=\"hero\" id=\"hero\"><h1 class=\"sr\">빈빈tcg 포켓몬 카드</h1>\n<div class=\"hand\" aria-hidden=\"true\"><img src=\"art/hero.jpg\" alt=\"\" width=\"585\" height=\"819\"><video muted loop playsinline preload=\"none\" data-src=\"art/hero.mp4\"></video></div>\n<div class=\"hero-ui\"><p id=\"got\" role=\"status\"></p><div class=\"cta\"><button class=\"btn\" type=\"button\" id=\"rip\" hidden>팩 뜯어 보기</button><a class=\"btn ghost\" href=\"#shop\">카드 보러 가기</a></div><p class=\"small\" id=\"tip\"></p></div></section>\n<section id=\"picks\" aria-label=\"인기 카드\"></section>\n<section id=\"shop\" class=\"wrap\"><div class=\"row\"><h2>팩, 낱장, 세트</h2><div class=\"filter\" id=\"filter\"></div></div><div class=\"grid\" id=\"products\"></div></section>\n<section class=\"lock\"><div class=\"wall\" aria-hidden=\"true\"><div><img src=\"art/pikachu-red.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/eevee.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/blastoise.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/kadabra.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/reshiram-gx.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/zapdos.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/flareon.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/giratina.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/cyndaquil.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/dark-charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard-xy.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu-red.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/eevee.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/blastoise.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/kadabra.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/reshiram-gx.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/zapdos.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/flareon.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/giratina.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/cyndaquil.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/dark-charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard-xy.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"></div><div><img src=\"art/reshiram-gx.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/zapdos.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/flareon.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/giratina.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/cyndaquil.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/dark-charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard-xy.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu-red.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/eevee.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/blastoise.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/kadabra.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/reshiram-gx.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/zapdos.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/flareon.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/giratina.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/cyndaquil.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/dark-charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard-xy.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu-red.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/eevee.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/blastoise.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/kadabra.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"></div><div><img src=\"art/giratina.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/cyndaquil.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/dark-charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard-xy.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu-red.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/eevee.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/blastoise.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/kadabra.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/reshiram-gx.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/zapdos.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/flareon.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/giratina.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/cyndaquil.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/dark-charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard-xy.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu-red.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/charizard.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/eevee.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/blastoise.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/kadabra.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/reshiram-gx.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/zapdos.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/flareon.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"><img src=\"art/pikachu.webp\" alt=\"\" width=\"744\" height=\"1039\" loading=\"lazy\"></div></div><div class=\"wrap\"><h2>사진 속 그 카드를<br>보내 드려요</h2><div>\n<p>낱장 카드는 가게에 있는 실물을 찍어 올려요. 사진에서 본 그 한 장을 슬리브와 탑로더에 넣어 보내요.</p>\n<p>받은 날부터 7일 안에 환불받을 수 있어요. 미성년자는 부모님 동의를 받고 주문해 주세요. <a href=\"/refund\">환불과 배송 안내</a></p></div></div></section>","item":"<div id=\"view\" class=\"wrap\"></div>","lookup":"<div class=\"wrap narrow\"><h1>주문 확인</h1><p>결제한 뒤 받은 주문번호와 휴대폰 번호를 적어 주세요.</p><form id=\"form\" novalidate>\n<label>주문번호<input name=\"orderId\" required placeholder=\"BB로 시작하는 번호\" autocapitalize=\"characters\"></label><label>휴대폰 번호<input name=\"phone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" required></label>\n<p class=\"err\" role=\"alert\" id=\"err\"></p><button class=\"btn wide\">주문 찾기</button></form></div>","order":"<div class=\"wrap narrow\"><h1>주문서</h1><div id=\"sum\"></div><form id=\"form\" novalidate>\n<label>받는 분<input name=\"name\" autocomplete=\"name\" required maxlength=\"30\"></label>\n<label>휴대폰 번호<input name=\"phone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" required placeholder=\"010-0000-0000\"></label>\n<label>우편번호<input name=\"zip\" inputmode=\"numeric\" autocomplete=\"postal-code\" required maxlength=\"5\"></label>\n<label>주소<input name=\"address\" autocomplete=\"street-address\" required maxlength=\"200\" placeholder=\"도로명 주소와 동, 호수\"></label>\n<label class=\"check\"><input type=\"checkbox\" name=\"agree\"><span><a href=\"/terms\" target=\"_blank\">이용약관</a>, <a href=\"/refund\" target=\"_blank\">환불과 배송 안내</a>, <a href=\"/privacy\" target=\"_blank\">개인정보 수집과 이용</a>에 동의해요.</span></label>\n<p class=\"small\">미성년자는 부모님 동의를 받고 주문해 주세요.</p>\n<p class=\"err\" role=\"alert\" id=\"err\"></p><button class=\"btn wide\" id=\"pay\">결제하기</button></form></div>","pay":"<div class=\"wrap narrow center\" id=\"view\" role=\"status\"><h1>결제를 확인하고 있어요</h1><p>창을 닫지 말고 잠시만 기다려 주세요.</p></div>","privacy":"<article class=\"wrap narrow doc\"><h1>개인정보처리방침</h1><p class=\"draft\">오픈 전에 사업자 정보를 넣고 전문가 확인을 받아야 하는 초안이에요.</p>\n<h2>모으는 정보와 이유</h2><p>주문과 배송, 환불을 위해 이름, 휴대폰 번호, 우편번호, 주소, 주문 내역을 모아요. 한꺼번에 주문을 넣는 부정 이용을 막기 위해 접속 IP를 모아요.</p>\n<h2>모으지 않는 정보</h2><p>카드번호, 유효기간, 비밀번호는 토스페이먼츠 결제창에서 입력하고 이 사이트에는 저장하지 않아요.</p>\n<h2>보관 기간</h2><p>계약과 청약철회, 대금 결제와 상품 공급 기록은 전자상거래법에 따라 5년, 소비자 불만과 분쟁 처리 기록은 3년 보관한 뒤 지워요.</p>\n<h2>처리를 맡기는 곳</h2><p>토스페이먼츠(결제), Supabase(주문 정보 보관), Vercel(사이트 운영), 택배사(배송, 정해지면 적어요). 국외 보관 여부와 지역은 오픈 전에 확정해서 적어요.</p>\n<h2>이용자의 권리</h2><p>언제든 내 정보를 보거나 고치거나 지워 달라고 할 수 있어요. 아래 고객센터로 연락해 주세요.</p>\n<h2>개인정보 보호책임자</h2><p>입력 전, 입력 전</p></article>","refund":"<article class=\"wrap narrow doc\"><h1>환불과 배송 안내</h1><p class=\"draft\">오픈 전에 사업자 정보를 넣고 전문가 확인을 받아야 하는 초안이에요.</p>\n<h2>팩, 낱장, 세트</h2><p>받은 날부터 7일 안에 환불받을 수 있어요. 마음이 바뀌어 돌려보내는 배송비는 구매자가 내요. 팩이나 박스를 뜯어 다시 팔기 어려워진 상품은 환불이 제한돼요.</p>\n<h2>상품이 다르거나 문제가 있을 때</h2><p>받은 상품이 안내와 다르면 받은 날부터 3개월 안에, 그 사실을 안 날부터 30일 안에 환불이나 교환을 받을 수 있어요. 배송비는 저희가 내요.</p>\n<h2>환불 시기</h2><p>상품을 돌려받은 날부터 3영업일 안에 결제를 취소해요. 아직 보내지 않은 상품은 환불을 신청한 날부터 3영업일 안에 취소해요.</p>\n<h2>배송</h2><p>배송비는 상품 가격에 들어 있어요. 결제한 날부터 3영업일 안에 보내요. 늦어지거나 보낼 수 없으면 먼저 연락드리고, 원하시면 환불해 드려요.</p>\n</article>","result":"<div class=\"wrap\" id=\"view\"></div>","terms":"<article class=\"wrap narrow doc\"><h1>이용약관</h1><p class=\"draft\">오픈 전에 사업자 정보를 넣고 전문가 확인을 받아야 하는 초안이에요.</p>\n<h2>1. 목적</h2><p>이 약관은 빈빈tcg(이하 \"가게\")가 운영하는 온라인 상점에서 상품을 사고팔 때 가게와 이용자의 권리와 의무를 정해요.</p>\n<h2>2. 주문과 계약</h2><p>이용자가 주문서를 쓰고 결제를 마치면 계약이 이루어져요.</p>\n<h2>3. 상품</h2><p>가게는 포켓몬 카드 팩, 낱장, 세트를 팔아요. 낱장은 가진 카드를 직접 찍어 올리고, 팩은 제조사가 만든 미개봉 상태 그대로 보내요. 팩에 어떤 카드가 들었는지는 가게도 알 수 없어요.</p>\n<h2>4. 미성년자의 주문</h2><p>미성년자가 법정대리인의 동의 없이 산 경우 본인이나 법정대리인이 계약을 취소할 수 있어요.</p>\n<h2>5. 환불과 배송</h2><p><a href=\"/refund\">환불과 배송 안내</a>를 따라요.</p>\n<h2>6. 책임과 분쟁</h2><p>가게의 잘못으로 생긴 손해는 가게가 배상해요. 분쟁이 생기면 소비자분쟁해결기준을 따르고, 한국 법을 적용해요.</p></article>"};
const DATA = {"products":[{"id":"pack-skies","category":"팩","name":"이볼빙 스카이 팩 (영문판)","intro":"카드 10장이 든 미개봉 팩이에요.","price":25000,"stock":24,"image":"art/p-pack.webp"},{"id":"p-pikachu","category":"낱장","name":"피카츄 241/236","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":58000,"stock":1,"image":"art/p-pikachu.webp"},{"id":"p-blastoise","category":"낱장","name":"거북왕 2/130 (영문판)","intro":"자석 케이스에 넣은 상태로 보내 드려요.","price":90000,"stock":1,"image":"art/p-blastoise.webp"},{"id":"p-giratina","category":"낱장","name":"기라티나 V 186/196","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":120000,"stock":2,"image":"art/p-giratina.webp"},{"id":"p-dark-charizard","category":"낱장","name":"나쁜 리자몽 (일본판)","intro":"자석 케이스에 넣은 상태로 보내 드려요.","price":110000,"stock":1,"image":"art/p-dark-charizard.webp"},{"id":"set-50","category":"세트","name":"카드 50장 묶음","intro":"같은 카드가 두 장 들어 있을 수 있어요.","price":15000,"stock":30,"image":"art/p-bulk.webp"},{"id":"p-charizard-v","category":"낱장","name":"리자몽 V 프로모","intro":"탑로더에 넣어 보내 드려요. 이젤은 들어 있지 않아요.","price":70000,"stock":2,"image":"art/p-charizard-v.webp"},{"id":"set-gx","category":"세트","name":"레시라무와 리자몽 GX 3장","intro":"일본판 카드 3장을 한 번에 보내 드려요.","price":180000,"stock":1,"image":"art/p-gx.webp"},{"id":"charizard","category":"낱장","name":"리자몽 4/102 (영문판)","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":150000,"stock":1,"image":"art/charizard.webp"},{"id":"charizard-xy","category":"낱장","name":"리자몽 11/108","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":45000,"stock":2,"image":"art/charizard-xy.webp"},{"id":"pikachu","category":"낱장","name":"피카츄 25/165","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":6000,"stock":8,"image":"art/pikachu.webp"},{"id":"eevee","category":"낱장","name":"이브이 55/82","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":9000,"stock":5,"image":"art/eevee.webp"},{"id":"zapdos","category":"낱장","name":"썬더 16/102","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":32000,"stock":2,"image":"art/zapdos.webp"},{"id":"flareon","category":"낱장","name":"나쁜 부스터 35/82","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":12000,"stock":3,"image":"art/flareon.webp"},{"id":"kadabra","category":"낱장","name":"윤겔라 32/102","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":8000,"stock":4,"image":"art/kadabra.webp"},{"id":"cyndaquil","category":"낱장","name":"브케인 57/111","intro":"슬리브와 탑로더에 넣어 보내 드려요.","price":7000,"stock":6,"image":"art/cyndaquil.webp"}]};
const $ = (s, r = document) => r.querySelector(s);
const won = n => n.toLocaleString('ko-KR') + '원';
let params = new URLSearchParams(L.search);
// 글자는 항상 textContent로 넣는다 (서버에서 온 값이 코드로 실행되지 않게)
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {}))
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k in e && k !== 'style') e[k] = v; else if (v != null) e.setAttribute(k, v);
  e.append(...kids.flat().filter(k => k != null && k !== false)); return e;
}
const img = (src, alt, w = 744, hgt = 1039) => h('img', { src, alt, width: w, height: hgt });
const photo = (src, alt) => h('img', { src, alt, loading: 'lazy' });
// 기울이면 무지개가 움직이는 카드
const holo = (src, alt, cls = '') => h('span', { className: 'holo ' + cls }, img(src, alt), h('i'));
const shelf = (p, big) => p.image.includes('/p-') ? h('div', { className: 'shelf' }, photo(p.image, p.name)) : h('div', { className: 'shelf cut' }, holo(p.image, p.name, big ? 'top' : 'rare'));
addEventListener('pointermove', e => { const c = e.target.closest?.('.holo'); for (const o of document.querySelectorAll('.holo.on')) if (o !== c) { o.classList.remove('on'); o.removeAttribute('style'); }
  if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.classList.add('on');
  for (const [k, v] of [['--x', x], ['--y', y]]) c.style.setProperty(k, Math.min(1, Math.max(0, v)).toFixed(3)); }, { passive: true });
let kept = null; const picked = { get: () => kept, set: v => { kept = v; } };

const pages = {
  async index() {
    const { products } = await api('home'); hero();
    const by = Object.fromEntries(products.map(p => [p.id, p]));
    const picks = [['리자몽', '구판부터 GX까지, 불꽃 뿜는 카드만 모았어요.', ['charizard', 'dark-charizard', 'charizard-xy', 'reshiram-gx'], ['charizard', 'p-dark-charizard', 'charizard-xy', 'set-gx']],
      ['피카츄와 친구들', '가장 먼저 찾는 그 얼굴들이에요.', ['pikachu-red', 'pikachu', 'eevee', 'zapdos'], ['p-pikachu', 'pikachu', 'eevee', 'zapdos']]];
    $('#picks').append(...picks.map(([t, intro, art, ids]) => h('div', { className: 'pan' },
      h('div', { className: 'pan-art' }, [art[1], art[2], art[3]].map(s => img(`art/${s}.webp`, '')), holo(`art/${art[0]}.webp`, '', 'top')),
      h('div', { className: 'pan-body' }, h('h2', {}, t), h('p', {}, intro), h('ul', {}, ids.map(i => by[i]).filter(Boolean).map(p => h('li', {}, h('a', { href: `/item?id=${p.id}` }, h('span', {}, p.name), h('b', {}, p.stock ? won(p.price) : '품절')))))))));
    const grid = $('#products'), cats = ['전체', ...new Set(products.map(p => p.category))];
    const draw = c => grid.replaceChildren(...products.filter(p => c === '전체' || p.category === c).map(p =>
      h('a', { className: 'prod', href: `/item?id=${p.id}` }, shelf(p),
        h('h3', {}, p.name), h('p', {}, p.stock ? won(p.price) : '품절'))));
    $('#filter').append(...cats.map((c, i) => h('button', { type: 'button', ariaPressed: String(!i), onclick: e => {
      for (const b of $('#filter').children) b.ariaPressed = String(b === e.target); draw(c); } }, c)));
    draw('전체');
  },

  async item() {
    const p = await api('product', { id: params.get('id') }); let qty = 1;
    document.title = `${p.name} | 빈빈tcg`;
    const out = h('output', {}, '1'), total = h('strong', {}, won(p.price));
    const step = d => () => { qty = Math.min(Math.max(qty + d, 1), Math.min(p.stock, 20)); out.textContent = qty; total.textContent = won(qty * p.price); };
    $('#view').append(h('div', { className: 'item' }, shelf(p, true), h('div', {},
      h('p', { className: 'kind' }, p.category), h('h1', {}, p.name), h('p', {}, p.intro), h('p', { className: 'price' }, h('strong', {}, won(p.price)), ' 배송비 포함'),
      p.stock ? [h('div', { className: 'step' }, h('button', { type: 'button', ariaLabel: '하나 빼기', onclick: step(-1) }, '−'), out, h('button', { type: 'button', ariaLabel: '하나 더하기', onclick: step(1) }, '+'), h('span', {}, `${p.stock}개 남음`)),
        h('p', { className: 'sum' }, '합계 ', total), h('button', { className: 'btn wide', type: 'button', onclick() { picked.set({ kind: 'product', id: p.id, qty, title: p.name, price: p.price }); L.href = '/order'; } }, '구매하기')] : h('p', { className: 'err' }, '품절됐어요.'),
      h('p', { className: 'small' }, '결제한 날부터 3영업일 안에 보내요. 받은 날부터 7일 안에 환불받을 수 있어요. ', h('a', { href: '/refund' }, '환불과 배송 안내')))));
  },

  async order() {
    const o = picked.get(); if (!o) return L.replace('/');
    const n = o.qty, err = $('#err'), btn = $('#pay'), form = $('#form');
    $('#sum').append(h('div', { className: 'sumbox' }, h('div', {}, h('b', {}, o.title), h('p', {}, `${n}개`)), h('strong', {}, won(n * o.price))));
    btn.textContent = `${won(n * o.price)} 결제하기`;
    if (params.get('fail')) err.textContent = '결제를 마치지 않았어요. 돈은 빠져나가지 않았어요.';
    form.onsubmit = async e => {
      e.preventDefault(); err.textContent = '';
      const f = new FormData(form);
      btn.disabled = true;
      try {
        const made = await api('order', { ...Object.fromEntries(f), kind: o.kind, id: o.id, qty: o.qty, prev: o.prev, agree: !!f.get('agree') });
        o.prev = made.orderId; picked.set(o);
        const T = await loadToss(), w = T(made.clientKey).widgets({ customerKey: T.ANONYMOUS });
        await w.setAmount({ value: made.amount, currency: 'KRW' });
        const win = await w.renderPaymentWindow({ orderName: made.title });
        win.on('paymentRequest', () => w.requestPayment({ orderId: made.orderId, orderName: made.title, successUrl: L.origin + '/pay', failUrl: L.origin + '/order?fail=1' })
          .catch(x => { err.textContent = x.message; btn.disabled = false; }));
        win.on('cancel', () => { win.destroy(); btn.disabled = false; });
      } catch (x) { err.textContent = x.message; btn.disabled = false; }
    };
  },

  async pay() {
    const run = async () => {
      try {
        const { token } = await api('confirm', { paymentKey: params.get('paymentKey'), orderId: params.get('orderId'), amount: params.get('amount') });
        kept = null; L.replace('/result#' + token);
      } catch (e) {
        const wait = e.status === 503 || !e.status;
        $('#view').replaceChildren(h('h1', {}, wait ? '아직 확인하고 있어요' : '결제하지 못했어요'), h('p', {}, e.message),
          wait ? h('button', { className: 'btn', type: 'button', onclick: run }, '다시 확인하기') : h('a', { className: 'btn', href: '/' }, '처음으로 가기'));
      }
    };
    await run();
  },

  async result() {
    const token = L.hash.slice(1); if (!token) return L.replace('/lookup');
    const o = await api('view', { token }), err = h('p', { className: 'err', role: 'alert' });
    const cancel = ['paid', 'refunding'].includes(o.status) && !o.shipped_at && h('button', { className: 'link', type: 'button', onclick: async e => {
      if (e.target.dataset.sure !== '1') { e.target.dataset.sure = '1'; e.target.textContent = `한 번 더 누르면 ${won(o.amount)}을 환불해요`; return; }
      e.target.disabled = true; try { await api('refund', { token }); L.reload(); } catch (x) { err.textContent = x.message; e.target.disabled = false; } } }, '주문 취소하고 환불하기');
    $('#view').append(h('h1', {}, o.status === 'refunded' ? '환불했어요' : o.status === 'refunding' ? '환불을 확인하고 있어요' : o.shipped_at ? '보냈어요' : '주문이 끝났어요'),
      h('dl', { className: 'info' }, [['주문번호', o.id], ['상품', o.title], ['결제 금액', won(o.amount)], o.refunded && ['환불 금액', won(o.refunded)], ['받는 분', o.name], ['주소', `(${o.zip}) ${o.address}`]].filter(Boolean).map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
      h('div', { className: 'tools' }, cancel || ''), err, h('p', { className: 'small' }, '주문번호를 적어 두면 주문 확인 메뉴에서 다시 볼 수 있어요. ', o.receipt_url?.startsWith('https://') && h('a', { href: o.receipt_url, target: '_blank', rel: 'noopener' }, '영수증 보기')));
  },

  lookup() {
    $('#form').onsubmit = async e => { e.preventDefault(); $('#err').textContent = '';
      try { L.href = '/result#' + (await api('lookup', Object.fromEntries(new FormData(e.target)))).token; } catch (x) { $('#err').textContent = x.message; } };
  },
};

// 3D를 못 띄우는 기기에서는 같은 장면을 영상으로 튼다
function film() { const v = $('.hand video'); if (!v) return; v.muted = true; v.src = v.dataset.src; v.play().catch(() => {}); }
// 첫 화면의 맛보기 팩
async function hero() {
  const box = $('#hero'), btn = $('#rip'), got = $('#got'), tip = $('#tip');
  const deck = [['pikachu-red', '피카츄', 1, 1], ['charizard', '리자몽', 1, 0], ['giratina', '기라티나 V', 2, 3], ['blastoise', '거북왕', 2, 2], ['pikachu', '피카츄', 3, 1], ['dark-charizard', '나쁜 리자몽', 2, 0], ['eevee', '이브이', 3, -1], ['zapdos', '썬더', 3, 1], ['cyndaquil', '브케인', 4, 0], ['flareon', '나쁜 부스터', 4, 0]];
  let n = 0, s; try { s = await (await import('./fx.ea2d33e9.js')).stage(box, { ring: deck.map(d => `art/${d[0]}.webp`), stars: [['charizard', '#ff7a2e', 0], ['pikachu-red', '#ffd23e', 1], ['blastoise', '#45b8ff', 2], ['giratina', '#b06bff', 3]].map(([k, ...x]) => [`art/${k}.webp`, ...x]) }); } catch (e) { console.warn('3D 대신 영상', e); return film(); }
  if (!box.isConnected) return s.destroy();
  box.classList.add('live'); btn.hidden = false; const idle = () => { box.classList.remove('dark'); btn.textContent = '팩 뜯어 보기'; got.textContent = ''; tip.textContent = '카드를 옆으로 밀면 돌아가요'; }; idle();
  s.onlost = () => { box.classList.remove('live', 'dark'); btn.hidden = true; got.textContent = tip.textContent = ''; film(); };
  let busy = false; const next = async () => { if (busy) return; busy = true;
    try { if (s.state === 'idle') await s.open();
      else if (s.state === 'face') { const [k, name, tier, mode] = deck[n < 2 ? n : Math.floor(Math.random() * deck.length)]; n++; btn.disabled = true; await s.flip(`art/${k}.webp`, tier, mode); got.textContent = `${name}${(name.charCodeAt(name.length - 1) - 44032) % 28 > 0 ? '이' : '가'} 나왔어요`; btn.textContent = '한 번 더 뜯기'; tip.textContent = '화면으로만 보는 맛보기예요. 카드를 돌려 보세요.'; }
      else if (s.state === 'show') { s.reset(); idle(); } } finally { busy = false; btn.disabled = false; } };
  s.onopen = () => { box.classList.add('dark'); tip.textContent = ''; btn.textContent = '카드 뒤집기'; }; btn.onclick = next; s.ontap = st => st !== 'show' && next();
}

// ---- 여기부터 미리보기 전용: 서버 대신 화면 안에서 흉내 낸다 ----
class E extends Error { constructor(m) { super(m); this.status = 400; } }
const orders = new Map();
const mock = {
  home: () => ({ products: DATA.products }), product: ({ id }) => DATA.products.find(p => p.id === id),
  order: b => { if (!b.name || !b.phone || !b.zip || !b.address) throw new E('받는 분, 휴대폰 번호, 주소를 적어 주세요.'); if (!b.agree) throw new E('안내를 확인하고 동의해 주세요.');
    const x = DATA.products.find(x => x.id === b.id), id = 'BB' + Date.now(), o = { id, kind: 'product', title: x.name + (b.qty > 1 ? ' ' + b.qty + '개' : ''), qty: b.qty, amount: b.qty * x.price, refunded: 0, status: 'paid', name: b.name, phone: b.phone, zip: b.zip, address: b.address };
    orders.set(id, o); return { orderId: id, title: o.title, amount: o.amount }; },
  confirm: ({ orderId }) => ({ token: orderId }), view: ({ token }) => ({ ...orders.get(token) }), refund: ({ token }) => { const o = orders.get(token); o.refunded = o.amount; o.status = 'refunded'; return {}; },
  lookup: ({ orderId, phone }) => { const o = orders.get(orderId.trim()); if (!o || o.phone !== phone) throw new E('주문번호와 휴대폰 번호가 맞는 주문이 없어요.'); return { token: o.id }; },
};
async function api(name, body = {}) { return mock[name](body); }
async function loadToss() { return () => ({ widgets: () => ({ setAmount() {}, renderPaymentWindow: async ({ orderName }) => { const on = {}; const d = h('dialog', { className: 'fakepay' }, h('h2', {}, '토스페이먼츠 결제창 자리'), h('p', {}, '미리보기라서 돈은 나가지 않아요. 실제 사이트에서는 여기에 토스페이먼츠 결제창이 떠요.'), h('p', {}, h('b', {}, orderName)),
  h('button', { className: 'btn wide', type: 'button', onclick: () => { d.remove(); on.paymentRequest(); } }, '결제된 것으로 보기'), h('button', { className: 'link', type: 'button', onclick: () => on.cancel() }, '취소'));
  document.body.append(d); d.addEventListener('cancel', e => { e.preventDefault(); on.cancel(); }); d.showModal(); return { on: (n, f) => { on[n] = f; }, destroy: () => d.remove() }; },
  requestPayment: async ({ orderId }) => go('/pay?paymentKey=x&orderId=' + orderId) }) }); }
async function go(u, how = 'pushState') {
  const x = new URL(u, 'https://x.x' + (cur.startsWith('/') ? cur : '/')); cur = x.pathname + x.search + x.hash; L.search = x.search; L.hash = x.hash; if (how) history[how](cur, ''); params = new URLSearchParams(x.search);
  const page = x.pathname.slice(1) || 'index'; document.body.dataset.page = page; $('#main').innerHTML = PAGES[page]; for (const e of document.querySelectorAll('.bar')) if (!$('#main').contains(e)) e.remove();
  scrollTo({ top: 0, behavior: 'instant' });
  try { await pages[page]?.(); window.pmZoomMark?.(); } catch (e) { $('#main').append(h('p', { className: 'wrap err' }, e.message)); }
  if (page === 'index' && x.hash) $(x.hash)?.scrollIntoView();
}
document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a || a.getAttribute('href') === '#main') return; e.preventDefault(); go(a.getAttribute('href').startsWith('#') ? '/' + a.getAttribute('href') : a.getAttribute('href')); });
addEventListener('popstate', e => e.state && go(e.state, null));
go('/', 'replaceState');
// 주소 뒤에 ?check 를 붙이면 맨 위에 이 기기의 3D 상태를 적는다
if (/check/.test(window.location.search)) { const log = []; const w = console.warn; console.warn = (...a) => { log.push(a.join(' ').slice(0, 160)); w(...a); }; addEventListener('error', e => log.push(e.message)); setInterval(() => { document.querySelector('.demo').textContent = [document.querySelector('.hero')?.className, innerWidth + 'x' + innerHeight, document.querySelector('.hero')?.offsetHeight, navigator.userAgent.match(/OS [\d_]+/)?.[0], ...log].join(' / '); }, 1000); }
