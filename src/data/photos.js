// Unsplash 사진(무료 라이선스). 2026-12-04에 사진 페이지를 직접 열어 작가와 라이선스를 확인했다.
// file은 images.unsplash.com의 photo- 뒤 경로, id는 unsplash.com/photos/<id> 주소다.
const photo = (id, file, author, username, alt) => ({ id, file, author, username, alt })

export const PHOTOS = {
  heroCamp: photo('F9-iw5yjs8I', '1785851099610-30a72cb36602', 'Aliaksei Lepik', 'vegfrt', '어두운 숲속 캠프장을 밝히는 텐트와 모닥불'),
  logFire: photo('HJDdrWtlkIY', '1616390499568-9ae971dcc053', 'Hans', 'hansphoto', '밤에 통나무 장작이 타오르는 모닥불'),
  mistTent: photo('P31F2ZsM0rQ', '1782190505460-7eb37f3d3121', 'Lydia Verbeke', 'verbeke52009', '안개 낀 숲속 공터의 파란 텐트'),
  forestLight: photo('fwpQH1i3slI', '1709483850020-c0e84a5f0b80', 'Ridha Ahmad Firdaus', 'ridhaaf', '숲의 나무 사이로 비치는 아침 햇살'),
  valleyTent: photo('RphQVFgH8aE', '1759323016141-e49813a8106c', 'Manu Alesanco', 'manualeso', '강이 흐르는 푸른 골짜기에 친 텐트'),
  orangeTent: photo('wTVr4HR4SBI', '1571863533956-01c88e79957e', 'Jesse Gardner', 'plasticmind', '산이 보이는 풀밭 위 주황색 텐트'),
  seaSunset: photo('cnmK7YlR8vQ', '1761767162480-bceb4871a173', 'Jonas B', 'jonas3344', '잔잔한 바다와 해변 너머로 지는 해'),
  vanBedSea: photo('Olpdt6vIqpY', '1649284538754-8d69dfa984cc', 'Sean Gatz', 'seangatz', '차 안 잠자리에서 바라본 바다'),
  vanSunset: photo('fpU02-MKu40', '1663017446445-102a0772cf63', 'Mark Harpur', 'luckybeanz', '노을 속 바닷가 언덕에 세운 밴'),
  dogTent: photo('eDgUyGu93Yw', '1508873696983-2dfd5898f08b', 'Patrick Hendry', 'worldsbetweenlines', '물가 텐트 안에 함께 있는 사람과 강아지'),
  starTent: photo('jLYa4sKIIPE', '1628087237369-e85896a29905', 'Nicola Pavan', 'pavan_nicola', '별이 뜬 밤하늘 아래 산 근처 풀밭의 텐트'),
  ridgeTents: photo('Q5UGK445ufo', '1764196259977-57f01dc9f1ca', 'Marek Piwnicki', 'marekpiwnicki', '해 뜰 무렵 산등성이에 친 텐트들'),
  glampTent: photo('VLqibdzuxu4', '1750802384184-cee359741961', 'Mohamed Hesham', 'h32ham', '해 질 녘 불을 밝힌 글램핑 텐트'),
  yellowTent: photo('Dy5k0u2NmPk', '1790504169618-99293bd6f89a', 'Prateek Srivastava', 'prateek05', '눈 덮인 봉우리 아래 푸른 골짜기의 노란 텐트'),
  backpacker: photo('jtKZ4EAxi_o', '1786029492126-5c405dd730e7', 'Nasik Lababan', 'nasik', '풀밭 산등성이에 배낭을 메고 앉은 사람'),
  snowFire: photo('dRzdw0DBf_k', '1770264580691-0b47b075e22a', 'Elliott Colburn', 'elliott_colburn_photos777', '눈 속에서 밝게 타오르는 모닥불'),
  roofTent: photo('70WxiuNxYoE', '1767936192877-d9e57dd5fa33', 'Leo_Visions', 'leo_visions_', '밤하늘 아래 루프탑 텐트를 올린 차'),
  baconPan: photo('0q4CX__U5cE', '1603038124597-2c5c207edf47', 'Blake Carpenter', 'blakepnw', '불 위 무쇠팬에서 익는 베이컨'),
  stoveCook: photo('EtSkUQpahbw', '1768146336075-c081a5702c50', 'Ed Wingate', 'ed_wingate', '야외에서 캠핑 스토브로 요리하는 사람'),
  fireCook: photo('cbvBcRUFWKk', '1692313532975-513a383c48f7', 'Conner Baker', 'connerbaker', '모닥불 위 프라이팬으로 요리하는 모습'),
  tentFire: photo('RU3DtnbuHaA', '1533243367503-0b7337004671', 'Kyle Loftus', 'kyleloftusstudios', '텐트 옆에서 타오르는 모닥불'),
  milkyWayVan: photo('bo_ZxzyBozw', '1789766706849-af6535a46744', 'Karla Hernandez', 'karlahernandez', '은하수 아래 불 켜진 캠핑카'),
  lakeTent: photo('F4fH5dAfZnE', '1602391833977-358a52198938', 'Lesly Derksen', 'lderksen', '산과 숲으로 둘러싸인 호숫가의 흰 텐트'),
  sunriseHiker: photo('N4d8smR0Yj8', '1772041045313-0500d3706819', 'Marek Piwnicki', 'marekpiwnicki', '해 뜰 무렵 산봉우리에 선 하이커'),
  coastCar: photo('tFEmy--9XV8', '1462897005938-416fea73793c', 'Joel DeMott', 'joeltd', '노을 지는 해안가에 세운 차'),
  nightFire: photo('g3lutX_kiys', '1558571196-0b0152de294c', 'Scott Osborn', 'scottosbornphoto', '밤 숲에서 타오르는 장작불'),
}

const UTM = 'utm_source=modakbul&utm_medium=referral'

export const photoUrl = (item, width) =>
  `https://images.unsplash.com/photo-${item.file}?auto=format&fit=crop&w=${width}&q=70`

export const photoPageUrl = (item) => `https://unsplash.com/photos/${item.id}?${UTM}`

export const authorUrl = (item) => `https://unsplash.com/@${item.username}?${UTM}`

export const UNSPLASH_URL = `https://unsplash.com/?${UTM}`
