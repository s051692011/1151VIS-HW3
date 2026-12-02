/* global d3 */
const cityOrder=['臺北市','新北市','桃園市','臺中市','臺南市','高雄市'];
const short={臺北市:'臺北',新北市:'新北',桃園市:'桃園',臺中市:'臺中',臺南市:'臺南',高雄市:'高雄'};
const colors={臺北市:'#176c71',新北市:'#3b82a0',桃園市:'#7c5ca8',臺中市:'#bd7b28',臺南市:'#ae4f62',高雄市:'#4b8057'};
const allCities=[...cityOrder];
const raw=[
 ['2023 Q1',123.36,113.05,132.20,137.73,142.67,130.16],['2023 Q2',124.63,114.22,134.80,140.01,143.41,132.73],
 ['2023 Q3',127.56,115.31,138.45,143.00,145.61,133.64],['2023 Q4',129.57,117.54,141.77,146.71,145.83,137.26],
 ['2024 Q1',133.49,119.56,147.42,150.87,151.58,140.68],['2024 Q2',137.76,123.11,153.73,157.34,154.71,149.49],
 ['2024 Q3',141.11,123.82,158.25,160.66,158.54,153.13],['2024 Q4',142.56,125.37,159.74,161.47,158.94,156.12],
 ['2025 Q1',141.76,124.72,158.05,158.48,157.17,151.83],['2025 Q2',141.71,124.77,158.22,156.76,155.71,152.27],
 ['2025 Q3',140.19,124.42,155.24,151.61,153.79,147.02],['2025 Q4',140.27,125.32,156.25,150.73,152.22,148.45],
 ['2026 Q1',139.79,125.88,154.61,148.70,150.07,143.18]
].map(([period,newTaipei,taipei,taoyuan,taichung,tainan,kaohsiung],i)=>({period,date:new Date(2023+Math.floor(i/4),(i%4)*3,1),'臺北市':taipei,'新北市':newTaipei,'桃園市':taoyuan,'臺中市':taichung,'臺南市':tainan,'高雄市':kaohsiung}));
const N=(quarter,date,author,tag,title,note,source,url,cities=allCities,metricNote='')=>({quarter,date,author,tag,title,note,source,url,cities,metricNote});
const news=[
 N('2023 Q3','2023/07/13','潘智義','新青安','超低利青安優貸方案 房仲：房市量縮可望緩和','新青安預定 8 月上路；報導記錄優惠條件與市場對買氣的預期。','中央社','https://www.cna.com.tw/news/firstnews/202307130219.aspx'),
 N('2023 Q3','2023/07/31','陳俊華','新青安','8月新制上路 陳建仁：青安貸款大升級減輕購屋負擔','政府說明新青安的利息補貼、額度與年限調整。','中央社','https://www.cna.com.tw/news/aipl/202307310168.aspx'),
 N('2023 Q4','2023/11/20','張璦','新青安','新青安上路3個月撥貸破萬戶 金額衝886億元增2.7倍','財政部公布方案上路後的戶數與撥貸金額。','中央社','https://www.cna.com.tw/news/afe/202311200246.aspx'),
 N('2023 Q4','2023/11/23','潘姿羽','新青安','新青安房貸方案 催出10月新承做房貸金額近2年新高','央行統計顯示新承做房貸金額走高。','中央社','https://www.cna.com.tw/news/afe/202311230228.aspx'),
 N('2023 Q4','2023/12/08','張璦','新青安','財部：新青安放寬條件 4個月助近2萬戶購屋成長2倍','財政部公布受惠戶數；作為需求面升溫的政策背景。','中央社','https://www.cna.com.tw/news/afe/202312080244.aspx'),
 N('2024 Q1','2024/01/11','張璦','新青安','新青安撐自住買氣 2023年房地合一稅593億元創高','報導將自住買氣與新青安列為市場活絡背景之一。','中央社','https://www.cna.com.tw/news/afe/202401110234.aspx'),
 N('2024 Q1','2024/01/15','賴言曦','漲勢趨緩','房價漲勢趨緩 專家：後市留意碳費影響','市場開始討論成本與政策對後市的影響。','中央社','https://www.cna.com.tw/news/afe/202401150254.aspx',['臺中市','臺南市','高雄市']),
 N('2024 Q2','2024/05/23','謝方瑋','新青安','新青安發威 房貸餘額年增率衝破9%改寫2年新高','報導以房貸餘額年增率描述購屋融資升溫。','中央社','https://www.cna.com.tw/news/afe/202405230308.aspx'),
 N('2024 Q2','2024/06/06','張璦','新青安','房市熱 財部：新青安非主因、行庫續精進貸後管理','財政部回應市場過熱爭議，指出房市有多重因素。','中央社','https://www.cna.com.tw/news/afe/202406060361.aspx'),
 N('2024 Q2','2024/06/11','陳俊華','政策檢討','內政部建議 新青安貸款不宜再配合加碼補貼','內政部提出不宜再加碼補貼的立場。','中央社','https://www.cna.com.tw/news/ahel/202406110310.aspx'),
 N('2024 Q2','2024/06/13','潘姿羽、蘇思云','信用管制','新青安釀信用膨脹？為何調升存款準備率？','央行調升存準率並加強選擇性信用管制的政策背景。','中央社','https://www.cna.com.tw/news/afe/202406130394.aspx'),
 N('2024 Q2','2024/06/25','何秀玲','交易升溫','房仲：今年房市量增價緩漲 交易量挑戰11年新高','市場分析亦提出景氣、資金與通膨預期等多重因素。','中央社','https://www.cna.com.tw/news/afe/202406250374.aspx'),
 N('2024 Q3','2024/09/03','潘智義','新青安','房仲：新青安上路一年買賣移轉35萬棟 比舊制多10萬','房仲以移轉棟數說明政策上路一年後的市場量能。','中央社','https://www.cna.com.tw/news/afe/202409030124.aspx'),
 N('2024 Q2','2024/10/24','內政部地政司','官方統計','國內景氣增溫 113年第2季住宅價格指數季漲4.02%','官方發布 Q2 指數；六都皆上漲。','內政部新聞發布','https://www.moi.gov.tw/News_Content.aspx?n=4&s=322225&sms=9009'),
 N('2024 Q4','2025/01/08','永慶房產集團研展中心','即時指數','房價反轉！2024Q4七都政大永慶房價指數現下跌','此為另一套即時價格指數，僅作市場轉折參考。','中央社訊息平台','https://www.cna.com.tw/postwrite/chi/392143',allCities,'該報導使用不同的即時指數；下列數值仍採本專案住宅價格指數口徑。'),
 N('2025 Q1','2025/09/04','內政部地政司','官方統計','房市交易持續降溫 114年第1季住宅價格指數轉為下跌','官方指數轉跌；中南部修正幅度高於北部。','內政部新聞發布','https://www.moi.gov.tw/News_Content.aspx?n=4&s=331438&sms=9009'),
 N('2025 Q2','2025/11/28','內政部地政司','官方統計','房市持續降溫 住宅價格指數連續2季下跌','住宅價格指數續跌，交易量同步收縮。','內政部新聞發布','https://www.moi.gov.tw/News_Content.aspx?n=2&s=334814&sms=9009'),
 N('2025 Q3','2025/12/15','何秀玲','北穩南弱','房仲：第3季六都房價呈北穩南弱 高雄跌幅最深','報導描述北部相對穩定、中南部回落的區域差異。','中央社','https://www.cna.com.tw/news/afe/202512150274.aspx'),
 N('2024 Q2','2024/05/31','潘姿羽','外部因素','央行：新青安後交易回溫、價格居高，購屋負擔增加','央行指出房貸負擔率與房價所得比逐季緩升。','中央社','https://www.cna.com.tw/news/afe/202405310311.aspx'),
 N('2024 Q2','2024/05/23','潘姿羽','外部因素','房貸利率升至2.176%創逾15年高，房市買氣仍熱','利率已升高但新承做房貸金額仍處高位。','中央社','https://www.cna.com.tw/news/afe/202405230303.aspx'),
 N('2024 Q4','2024/09/19','潘姿羽','外部因素','央行第7波信用管制：第2戶成數降至5成並擴及全國','信貸條件緊縮，為後續量縮與價格修正的同期因素。','中央社','https://www.cna.com.tw/news/afe/202409190262.aspx'),
 N('2024 Q4','2025/01/22','潘姿羽','外部因素','2024年新承作房貸1.16兆創高，管控後第4季量能萎縮','新青安催出買氣；銀行放款水位與管制後季末量能轉弱。','中央社','https://www.cna.com.tw/news/afe/202501220358.aspx'),
 N('2025 Q1','2025/07/03','何秀玲','所得負擔','薪資追不上房價：北市、新北、台中平均月薪不足繳房貸','以聯徵房貸與平均提繳工資估算，三市個人平均月薪不足支付月付房貸。','中央社','https://www.cna.com.tw/news/afe/202507030125.aspx'),
 N('2024 Q2','2024/06/13','賴于榛','外部因素','政院回應新青安助漲爭議：維持自住目標並強化貸後管理','行政院回應外界對新青安助漲交易的質疑，並說明自住查核。','中央社','https://www.cna.com.tw/news/aipl/202406130174.aspx'),
];
// 房價所得比與指數皆是不同單位，不能直接相除或推論因果。
const fmt=d3.format('.1f');
const fmt2=d3.format('.2f');
const pct=n=>`${n>=0?'+':''}${n.toFixed(1)}%`;
const periodFromDate=date=>{const m=/^(\d{4})\/(\d{2})\/(\d{2})$/.exec(date);return m?`${m[1]} Q${Math.ceil(+m[2]/3)}`:null;};
const quarterIndex=period=>raw.findIndex(d=>d.period===period);
const active=new Set(cityOrder);
let rows=[],onlyIncrease=false,selectedQuarter=raw.at(-1).period,filter='all',hoverQuarter=null;
const metricInterval=period=>{
  const i=quarterIndex(period);
  if(i<0)return '無對應的季度統計值';
  if(i===0)return `${period} 為本專案起始季，沒有上一季可計算季變動`;
  const a=raw[i-1],b=raw[i];
  return `${a.period} → ${b.period}｜${cityOrder.map(c=>`${short[c]} ${pct((b[c]/a[c]-1)*100)}`).join('｜')}`;
};
const cityText=cities=>cities.length===6?'六都':cities.map(c=>short[c]).join('、');
// 官方發布晚於資料季的新聞，兩種時間分開紀錄；日期缺失不臆測。
const enrichedNews=news.map((d,i)=>({...d,id:i,pubQuarter:periodFromDate(d.date),refQuarter:d.quarter}));
const humanDate=d=>d.date;
const quarterNote=d=>d.pubQuarter===d.refQuarter
  ?`發布：${d.date}（${d.pubQuarter}）`:`發布：${d.date}${d.pubQuarter?`（${d.pubQuarter}）`:''}｜所談資料／事件：${d.refQuarter}`;
const tooltip=d3.select('#tip');
function placeTooltip(event,html){
  tooltip.html(html).style('display','block');
  const el=tooltip.node(),left=Math.max(8,Math.min(event.clientX+14,window.innerWidth-el.offsetWidth-8)),top=Math.max(8,Math.min(event.clientY+14,window.innerHeight-el.offsetHeight-8));
  tooltip.style('left',`${left}px`).style('top',`${top}px`);
}
function hideTooltip(){tooltip.style('display','none');}
function renderToggles(){
 d3.select('#city-toggles').selectAll('button').data(cityOrder).join('button')
  .attr('class',d=>active.has(d)?'is-active':'').attr('aria-pressed',d=>active.has(d))
  .html(d=>`<i aria-hidden="true" style="background:${colors[d]}"></i>${d}`)
  .on('click',(_,d)=>{active.has(d)?active.delete(d):active.add(d);renderToggles();drawPrice();});
}
function renderQuarterButtons(){
 d3.select('#quarterButtons').selectAll('button').data(raw).join('button')
  .attr('class',d=>selectedQuarter===d.period?'is-active':'')
  .attr('aria-pressed',d=>selectedQuarter===d.period)
  .text(d=>d.period)
  .on('click',(_,d)=>{selectedQuarter=d.period;renderQuarterButtons();renderQuarterNews(d.period);drawPrice();});
}
function newsCard(d){
 return `<article class="quarter-item"><p class="news-meta">${d.tag}｜${d.source}</p><a href="${d.url}" target="_blank" rel="noopener noreferrer">${d.title}</a><p>${d.note}</p><p class="news-date">${quarterNote(d)}</p>${d.metricNote?`<p>${d.metricNote}</p>`:''}</article>`;
}
function renderQuarterNews(period){
 const published=enrichedNews.filter(d=>d.pubQuarter===period);
 const refOnly=enrichedNews.filter(d=>d.refQuarter===period && d.pubQuarter!==period);
 const html=`<p class="panel-kicker">NEWS × QUARTER</p><h3>${period} 季度新聞</h3>
 <p class="quarter-intro">上方首先依<strong>新聞發布日期</strong>分類；另列報導其他時間發布、但內容關聯本季的資料。<strong>新聞不代表房價漲跌的原因。</strong></p>
 <p class="quarter-stat">指數與前一季比較：${metricInterval(period)}</p>
 <h4>本季發布（${published.length} 筆）</h4>${published.length?published.map(newsCard).join(''):'<p class="quarter-intro">本季沒有匯入的新聞。</p>'}
 ${refOnly.length?`<h4>其他季度發布、涉及本季（${refOnly.length} 筆）</h4>${refOnly.map(newsCard).join('')}`:''}`;
 d3.select('#quarterNews').html(html);
}
function drawPrice(){
 const root=d3.select('#priceChart');root.selectAll('*').remove();
 const width=Math.max(root.node().clientWidth,610),height=405,m={top:28,right:22,bottom:50,left:52};
 const svg=root.append('svg').attr('viewBox',`0 0 ${width} ${height}`).attr('role','img').attr('aria-label','六都住宅價格指數：2023年第1季至2026年第1季折線圖，2016年為100');
 const vals=raw.flatMap(d=>cityOrder.map(c=>d[c]));
 const x=d3.scaleTime().domain(d3.extent(raw,d=>d.date)).range([m.left,width-m.right]);
 const y=d3.scaleLinear().domain([d3.min(vals)-5,d3.max(vals)+5]).nice().range([height-m.bottom,m.top]);
 svg.append('g').attr('class','grid').attr('transform',`translate(${m.left},0)`).call(d3.axisLeft(y).ticks(6).tickSize(-(width-m.left-m.right)).tickFormat(''));
 svg.append('g').attr('transform',`translate(0,${height-m.bottom})`).call(d3.axisBottom(x).ticks(d3.timeMonth.every(6)).tickFormat(d3.timeFormat('%Y Q%q')));
 svg.append('g').attr('transform',`translate(${m.left},0)`).call(d3.axisLeft(y).ticks(6));
 svg.append('text').attr('class','axis-title').attr('x',m.left).attr('y',16).text('住宅價格指數（2016 年＝100）');
 cityOrder.forEach(c=>{if(active.has(c))svg.append('path').datum(raw).attr('class','line').attr('stroke',colors[c]).attr('d',d3.line().x(d=>x(d.date)).y(d=>y(d[c])));});
 const selected=raw.find(d=>d.period===selectedQuarter)??raw.at(-1);
 svg.append('line').attr('class','focus-line selected-line').attr('x1',x(selected.date)).attr('x2',x(selected.date)).attr('y1',m.top).attr('y2',height-m.bottom);
 const focus=svg.append('g').style('display','none');focus.append('line').attr('class','focus-line').attr('y1',m.top).attr('y2',height-m.bottom);
 cityOrder.forEach(c=>focus.append('circle').attr('class',`dot-${c}`).attr('r',5).attr('fill',colors[c]));
 const show=(event,commit=false)=>{
  const [mx]=d3.pointer(event),i=d3.leastIndex(raw,d=>Math.abs(x(d.date)-mx)),d=raw[i];
  focus.style('display',null);focus.select('line').attr('x1',x(d.date)).attr('x2',x(d.date));
  cityOrder.forEach(c=>focus.select(`.dot-${c}`).attr('cx',x(d.date)).attr('cy',y(d[c])).style('display',active.has(c)?null:'none'));
  if(commit){selectedQuarter=d.period;renderQuarterButtons();renderQuarterNews(d.period);drawPrice();}
  placeTooltip(event,`<strong>${d.period}</strong><br>${cityOrder.filter(c=>active.has(c)).map(c=>`${c} ${fmt2(d[c])}`).join('<br>')||'目前未選任何城市'}<br><small>點選固定右側新聞季度</small>`);
 };
 svg.append('rect').attr('x',m.left).attr('y',m.top).attr('width',width-m.left-m.right).attr('height',height-m.top-m.bottom)
 .attr('fill','transparent').on('mousemove',e=>show(e)).on('click',e=>show(e,true)).on('mouseleave',()=>{focus.style('display','none');hideTooltip();});
}
function drawRank(){
 if(!rows.length)return;
 const key=document.querySelector('#year').value,data=[...rows].sort((a,b)=>b[key]-a[key]),root=d3.select('#rankChart');root.selectAll('*').remove();
 const w=Math.max(root.node().clientWidth,610),h=60+data.length*48,m={top:20,right:82,bottom:34,left:75};
 const x=d3.scaleLinear().domain([0,d3.max(data,d=>d[key])+1]).range([m.left,w-m.right]),y=d3.scaleBand().domain(data.map(d=>d.city)).range([m.top,h-m.bottom]).padding(.28);
 const svg=root.append('svg').attr('viewBox',`0 0 ${w} ${h}`).attr('role','img').attr('aria-label','六都房價所得比當期排名長條圖');
 svg.append('g').attr('transform',`translate(0,${h-m.bottom})`).call(d3.axisBottom(x).ticks(6));svg.append('g').attr('transform',`translate(${m.left},0)`).call(d3.axisLeft(y));
 svg.selectAll('rect.bar').data(data).join('rect').attr('class','bar').attr('x',x(0)).attr('y',d=>y(d.city)).attr('width',d=>x(d[key])-x(0)).attr('height',y.bandwidth()).attr('rx',5).attr('fill',d=>colors[d.city]);
 svg.selectAll('text.value').data(data).join('text').attr('class','label value').attr('x',d=>x(d[key])+7).attr('y',d=>y(d.city)+y.bandwidth()/2+5).text(d=>`${fmt(d[key])} 倍`);
}
function drawDiff(){
 if(!rows.length)return;
 let data=rows.filter(d=>!onlyIncrease||d.delta>0),sort=document.querySelector('#sort').value;
 data=[...data].sort(sort==='delta'?(a,b)=>b.delta-a.delta:sort==='latest'?(a,b)=>b.ratio_2025q4-a.ratio_2025q4:(a,b)=>cityOrder.indexOf(a.city)-cityOrder.indexOf(b.city));
 const root=d3.select('#diffChart');root.selectAll('*').remove();
 const w=Math.max(root.node().clientWidth,610),h=64+data.length*55,m={top:20,right:115,bottom:38,left:75};
 const x=d3.scaleLinear().domain([0,16]).range([m.left,w-m.right]),y=d3.scaleBand().domain(data.map(d=>d.city)).range([m.top,h-m.bottom]).padding(.36);
 const svg=root.append('svg').attr('viewBox',`0 0 ${w} ${h}`).attr('role','img').attr('aria-label','六都2016與2025房價所得比啞鈴比較圖');
 svg.append('g').attr('class','grid').attr('transform',`translate(0,${h-m.bottom})`).call(d3.axisBottom(x).ticks(8).tickSize(-(h-m.top-m.bottom)).tickFormat(''));
 svg.append('g').attr('transform',`translate(0,${h-m.bottom})`).call(d3.axisBottom(x).ticks(8));
 svg.append('g').attr('transform',`translate(${m.left},0)`).call(d3.axisLeft(y));
 const g=svg.selectAll('g.city').data(data).join('g').attr('class','city').style('cursor','help');
 g.append('line').attr('x1',d=>x(d.ratio_2016q4)).attr('x2',d=>x(d.ratio_2025q4)).attr('y1',d=>y(d.city)+y.bandwidth()/2).attr('y2',d=>y(d.city)+y.bandwidth()/2).attr('stroke',d=>d.delta>=0?'#b67a36':'#5d88a8').attr('stroke-width',4);
 g.append('circle').attr('cx',d=>x(d.ratio_2016q4)).attr('cy',d=>y(d.city)+y.bandwidth()/2).attr('r',7).attr('fill','#a5adba');
 g.append('circle').attr('cx',d=>x(d.ratio_2025q4)).attr('cy',d=>y(d.city)+y.bandwidth()/2).attr('r',7).attr('fill','#176c71');
 g.append('text').attr('class','label').attr('x',w-m.right+8).attr('y',d=>y(d.city)+y.bandwidth()/2+5).text(d=>`${d.delta>=0?'+':''}${fmt(d.delta)} 倍`);
 g.on('mousemove',(e,d)=>placeTooltip(e,`<strong>${d.city}</strong><br>2016 Q4：${fmt(d.ratio_2016q4)} 倍<br>2025 Q4：${fmt(d.ratio_2025q4)} 倍<br>變化：${d.delta>=0?'+':''}${fmt(d.delta)} 倍`)).on('mouseleave',hideTooltip);
}
function renderNews(){
 const options=[['all','全部'],...cityOrder.map(c=>[c,short[c]])];
 d3.select('#news-filters').selectAll('button').data(options).join('button').attr('class',d=>filter===d[0]?'is-active':'')
 .attr('aria-pressed',d=>filter===d[0]).text(d=>d[1]).on('click',(_,d)=>{filter=d[0];renderNews();});
 const shown=enrichedNews.filter(d=>filter==='all'||d.cities.includes(filter))
 .sort((a,b)=>{const x=a.date.replaceAll('/',''),y=b.date.replaceAll('/','');return y.localeCompare(x);});
 d3.select('#newsCount').text(`顯示 ${shown.length} / ${enrichedNews.length} 筆報導與資料發布`);
 d3.select('#news-list').selectAll('article').data(shown,d=>d.id).join('article').attr('class','news-item')
 .html(d=>`<div><div class="news-period">${d.pubQuarter??'未註明'}</div><div class="news-cities">${cityText(d.cities)}</div></div><div><h3><a href="${d.url}" target="_blank" rel="noopener noreferrer">${d.title}</a></h3><p>${d.source}｜${d.author}｜${d.date}<br>${d.note}<br><strong>${quarterNote(d)}</strong></p></div><span class="tag">${d.tag}</span>`);
}
function renderRaw(){
 d3.select('#raw-table').html(`<table><thead><tr><th>季度</th>${cityOrder.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${raw.map(d=>`<tr><td>${d.period}</td>${cityOrder.map(c=>`<td>${fmt2(d[c])}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
}
// 監測CSV讀取及資料完整性；避免404或錯誤CSV讓圖表默默顯示空白。
d3.csv('data.csv',d=>({city:d.city,ratio_2016q4:+d.ratio_2016q4,ratio_2025q4:+d.ratio_2025q4,delta:+d.ratio_2025q4-(+d.ratio_2016q4)}))
.then(data=>{
 if(data.length!==6||new Set(data.map(d=>d.city)).size!==6||data.some(d=>!cityOrder.includes(d.city)||![d.ratio_2016q4,d.ratio_2025q4].every(Number.isFinite)))throw Error('CSV內容與六都欄位不一致');
 rows=data;drawRank();drawDiff();
 document.querySelector('#year').addEventListener('change',drawRank);
 document.querySelector('#sort').addEventListener('change',drawDiff);
 document.querySelector('#filterIncrease').addEventListener('click',()=>{onlyIncrease=true;document.querySelector('#filterIncrease').classList.add('selected');document.querySelector('#reset').classList.remove('selected');drawDiff();});
 document.querySelector('#reset').addEventListener('click',()=>{onlyIncrease=false;document.querySelector('#reset').classList.add('selected');document.querySelector('#filterIncrease').classList.remove('selected');drawDiff();});
}).catch(e=>{console.error(e);d3.select('#rankChart').text('資料載入失敗：請使用 Live Server 或 GitHub Pages 開啟，並檢查 data.csv。');d3.select('#diffChart').text('資料載入失敗。');});
let resizeHandle;
window.addEventListener('resize',()=>{clearTimeout(resizeHandle);resizeHandle=setTimeout(()=>{drawPrice();drawRank();drawDiff();},150);});
renderToggles();renderQuarterButtons();drawPrice();renderQuarterNews(selectedQuarter);renderNews();renderRaw();
