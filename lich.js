// Âm lịch Việt Nam: thuật toán thiên văn (điểm sóc + trung khí), múi giờ GMT+7
const PI=Math.PI,F=Math.floor,R=PI/180,TZ=7/24,SYN=29.530588853,E0=2415021.076998695,mod=(a,b)=>((a%b)+b)%b;
const CAN='Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' '),CHI='Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
function jdn(d,m,y){const a=F((14-m)/12),Y=y+4800-a,M=m+12*a-3;return d+F((153*M+2)/5)+365*Y+F(Y/4)-F(Y/100)+F(Y/400)-32045}
function sol(j){const a=j+32044,b=F((4*a+3)/146097),c=a-F(146097*b/4),d=F((4*c+3)/1461),e=c-F(1461*d/4),m=F((5*e+2)/153);return{d:e-F((153*m+2)/5)+1,m:m+3-12*F(m/10),y:100*b+d-4800+F(m/10)}}
function newMoon(k){const T=k/1236.85,T2=T*T,T3=T2*T,s=x=>Math.sin(x*R);
 let j=2415020.75933+29.53058868*k+.0001178*T2-.000000155*T3+.00033*s(166.56+132.87*T-.009173*T2);
 const M=359.2242+29.10535608*k-.0000333*T2-.00000347*T3,P=306.0253+385.81691806*k+.0107306*T2+.00001236*T3,A=21.2964+390.67050646*k-.0016528*T2-.00000239*T3;
 j+=(.1734-.000393*T)*s(M)+.0021*s(2*M)-.4068*s(P)+.0161*s(2*P)-.0004*s(3*P)+.0104*s(2*A)-.0051*s(M+P)-.0074*s(M-P)+.0004*s(2*A+M)-.0004*s(2*A-M)-.0006*s(2*A+P)+.001*s(2*A-P)+.0005*s(2*P+M);
 return j-(T<-11?.001+.000839*T+.0002261*T2-.00000845*T3-.000000081*T*T3:-.000278+.000265*T+.000262*T2)}
const NM=k=>F(newMoon(k)+.5+TZ);
function sun(j){const T=(j-2451545)/36525,M=(357.5291+35999.0503*T-.0001559*T*T)*R;
 return mod(280.46645+36000.76983*T+.0003032*T*T+(1.9146-.004817*T)*Math.sin(M)+(.019993-.000101*T)*Math.sin(2*M)+.00029*Math.sin(3*M)-.00569-.00478*Math.sin((125.04-1934.136*T)*R),360)}
const dayStart=j=>j-.5-TZ,SL=j=>F(sun(dayStart(j))/30);
const c11={};function M11(y){if(c11[y])return c11[y];const k=F((jdn(31,12,y)-2415021)/SYN);let n=NM(k);if(SL(n)>=9)n=NM(k-1);return c11[y]=n}
function leapOff(a){const k=F((a-E0)/SYN+.5);let i=1,l,r=SL(NM(k+1));do{l=r;i++;r=SL(NM(k+i))}while(r!==l&&i<14);return i-1}
function lunar(j){const y=sol(j).y,k=F((j-E0)/SYN);let s=NM(k+1);if(s>j)s=NM(k);if(s>j)s=NM(k-1);
 let a=M11(y),b=a,Y;if(a>=s){Y=y;a=M11(y-1)}else{Y=y+1;b=M11(y+1)}
 const df=F((s-a)/29);let m=df+11,leap=false;if(b-a>365){const o=leapOff(a);if(df>=o){m=df+10;leap=df===o}}
 if(m>12)m-=12;if(m>=11&&df<4)Y--;
 const len=NM(Math.round((s-E0)/SYN)+1)-s;return{d:j-s+1,m,y:Y,leap,len}}
function toSol(d,m,y,leap){const a=m<11?M11(y-1):M11(y),b=m<11?M11(y):M11(y+1);let o=mod(m-11,12);
 if(b-a>365){const L=leapOff(a);if(leap&&mod(L-2,12)!==mod(m,12))return 0;if(leap||o>=L)o++}else if(leap)return 0;
 const j=NM(F(.5+(a-E0)/SYN)+o)+d-1,l=lunar(j);return l.d===d&&l.m===m&&l.leap===!!leap?j:0}
const dCan=j=>mod(j+9,10),dChi=j=>mod(j+1,12),yCC=y=>CAN[mod(y+6,10)]+' '+CHI[mod(y+8,12)];
const mCC=(m,y)=>CAN[mod(y*12+m+3,10)]+' '+CHI[mod(m+1,12)];
const GOD='Thanh Long,Minh Đường,Thiên Hình,Chu Tước,Kim Quỹ,Kim Đường,Bạch Hổ,Ngọc Đường,Thiên Lao,Huyền Vũ,Tư Mệnh,Câu Trần'.split(','),GOOD=[1,1,0,0,1,1,0,1,0,0,1,0];
const god=(c,base)=>mod(c-8-2*base,12);
const dayGod=(j,l)=>god(dChi(j),mod(l.m+1,12));
const TERM='Xuân phân,Thanh minh,Cốc vũ,Lập hạ,Tiểu mãn,Mang chủng,Hạ chí,Tiểu thử,Đại thử,Lập thu,Xử thử,Bạch lộ,Thu phân,Hàn lộ,Sương giáng,Lập đông,Tiểu tuyết,Đại tuyết,Đông chí,Tiểu hàn,Đại hàn,Lập xuân,Vũ thủy,Kinh trập'.split(',');
const term=j=>F(sun(dayStart(j+1))/15); // tiết đang có hiệu lực, tính cả ngày bắt đầu
const TRUC='Kiến,Trừ,Mãn,Bình,Định,Chấp,Phá,Nguy,Thành,Thu,Khai,Bế'.split(',');
const truc=j=>mod(dChi(j)-(F(mod(sun(dayStart(j+1))-315,360)/30)+2),12);
const TU='Giác,Cang,Đê,Phòng,Tâm,Vĩ,Cơ,Đẩu,Ngưu,Nữ,Hư,Nguy,Thất,Bích,Khuê,Lâu,Vị,Mão,Tất,Chủy,Sâm,Tỉnh,Quỷ,Liễu,Tinh,Trương,Dực,Chẩn'.split(',');
const tu=j=>mod(j+11,28);
const NAP='Hải Trung Kim,Lư Trung Hỏa,Đại Lâm Mộc,Lộ Bàng Thổ,Kiếm Phong Kim,Sơn Đầu Hỏa,Giản Hạ Thủy,Thành Đầu Thổ,Bạch Lạp Kim,Dương Liễu Mộc,Tuyền Trung Thủy,Ốc Thượng Thổ,Tích Lịch Hỏa,Tùng Bách Mộc,Trường Lưu Thủy,Sa Trung Kim,Sơn Hạ Hỏa,Bình Địa Mộc,Bích Thượng Thổ,Kim Bạch Kim,Phú Đăng Hỏa,Thiên Hà Thủy,Đại Trạch Thổ,Thoa Xuyến Kim,Tang Đố Mộc,Đại Khê Thủy,Sa Trung Thổ,Thiên Thượng Hỏa,Thạch Lựu Mộc,Đại Hải Thủy'.split(',');
const nap=j=>NAP[F(mod(j+49,60)/2)];
