/* Base de alimentos compartida por el formulario y el constructor de planes.
   Una línea por alimento:
   id | nombre | grupo | proteína | carbohidrato | grasa (por 100 g) | medida | gramos por medida | paso (g) | máximo por comida (g) | comidas | tipo | alérgenos | factor en crudo
   Grupos: PA proteína animal · PL huevo y lácteos · PV proteína vegetal · L leguminosas · C carbohidratos · F frutas · V verduras · G grasas
   Comidas: d desayuno · p principal · m merienda */
const ALIMENTOS = `
pollo|Pechuga de pollo|PA|22.5|0|2.6|palma|120|5|260|p|pollo||
muslo|Muslo de pollo sin piel|PA|19.7|0|5.7|unidad|110|5|260|p|pollo||
pavo|Pechuga de pavo|PA|23.7|0|1.5|palma|120|5|260|p|pollo||
res|Carne de res magra|PA|21.5|0|5|palma|120|5|250|p|carne||
molida|Carne molida magra|PA|20|0|10|porción|120|5|250|p|carne||
cerdo|Lomo de cerdo|PA|21|0|4|palma|120|5|250|p|cerdo||
cordero|Cordero magro|PA|20|0|8|palma|120|5|250|p|carne||
higado|Hígado de res|PA|20.4|3.9|3.6|porción|100|5|150|p|carne||
tilapia|Tilapia o pescado blanco|PA|20|0|1.7|filete|130|5|280|p|pescado|pescado|
salmon|Salmón|PA|20|0|13|filete|130|5|220|p|pescado|pescado|
trucha|Trucha|PA|20.5|0|6.6|filete|130|5|260|p|pescado|pescado|
atun|Atún en agua|PA|25|0|1|lata|120|10|200|dpm|pescado|pescado|
sardina|Sardinas|PA|17|2|10|lata|155|10|160|p|pescado|pescado|
camaron|Camarón|PA|20|0.2|1|taza|140|5|280|p|marisco|mariscos|
huevo|Huevo|PL|12.6|0.7|9.5|unidad|50|50|150|dpm|huevo|huevo|
clara|Claras de huevo|PL|10.9|0.7|0.2|clara|30|30|240|dm|huevo|huevo|
yogur|Yogur griego natural|PL|10|4|0.4|taza|200|10|350|dm|lacteo|leche|
kumis|Yogur natural o kumis|PL|3.5|4.7|1.5|vaso|200|10|400|dm|lacteo|leche|
leche|Leche descremada|PL|3.4|5|0.2|vaso|240|20|400|dm|lacteo|leche|
deslactosada|Leche deslactosada|PL|3.3|4.8|1.5|vaso|240|20|400|dm|lacteosl|leche|
queso|Queso campesino|PL|18|2|15|tajada|40|10|100|dm|lacteo|leche|
cuajada|Cuajada|PL|14|3|8|tajada|50|10|150|dm|lacteo|leche|
cottage|Queso cottage|PL|11|3.4|4.3|½ taza|110|10|300|dm|lacteo|leche|
whey|Proteína de suero|PL|78|8|6|medida|30|5|45|dm|lacteo|leche|
tofu|Tofu firme|PV|15|2|8|porción|120|10|300|dpm|vegetal|soya|
tempeh|Tempeh|PV|19|9|11|porción|100|10|220|p|vegetal|soya|
edamame|Edamame|PV|11.9|8.9|5.2|taza|155|10|280|pm|vegetal|soya|
texturizada|Soya texturizada (peso en seco)|PV|50|33|1.2|½ taza|25|5|70|p|vegetal|soya|
seitan|Seitán|PV|24|5|2|porción|100|10|200|p|vegetal|gluten|
bebidasoya|Bebida de soya fortificada sin azúcar|PV|3.3|1.8|1.8|vaso|240|20|480|dm|vegetal|soya|
yogursoya|Yogur de soya natural|PV|4|5|2.2|taza|200|10|350|dm|vegetal|soya|
provegetal|Proteína vegetal en polvo|PV|76|6|6|medida|30|5|50|dm|vegetal||
frijol|Fríjol|L|8.7|22.8|0.5|taza|170|10|260|dp|vegetal||0.4
lenteja|Lenteja|L|9|20|0.4|taza|170|10|260|p|vegetal||0.4
garbanzo|Garbanzo|L|8.9|27|2.6|taza|165|10|260|p|vegetal||0.42
arveja|Arveja verde|L|5.4|15.6|0.2|taza|160|10|260|p|vegetal||
hummus|Hummus|L|7.9|14.3|9.6|cucharada|15|5|90|dm|vegetal|ajonjoli|
arroz|Arroz blanco|C|2.7|28|0.3|taza|160|5|400|p|vegetal||0.36
integral|Arroz integral|C|2.6|23|0.9|taza|160|5|400|p|vegetal||0.4
jazmin|Arroz jazmín o para sushi|C|2.4|28.7|0.2|taza|160|5|400|p|vegetal||0.38
fideoarroz|Fideos de arroz|C|1.8|24|0.2|taza|175|10|400|p|vegetal||0.4
soba|Fideos soba o udon|C|4|21.5|0.2|taza|115|10|420|p|vegetal|gluten|0.4
pasta|Pasta|C|5.8|30|0.9|taza|140|10|380|p|vegetal|gluten|0.42
quinua|Quinua|C|4.4|21.3|1.9|taza|185|10|380|dp|vegetal||0.36
cuscus|Cuscús o bulgur|C|3.6|21|0.2|taza|160|10|380|p|vegetal|gluten|0.4
avena|Avena en hojuelas|C|13|60|7|cucharada|10|5|120|dm|vegetal|gluten|
arepa|Arepa delgada|C|5|44|1.5|arepa|60|20|180|dm|vegetal||
pan|Pan integral|C|9|43|3.5|tajada|30|15|150|dm|vegetal|gluten|
panblanco|Pan blanco o de masa madre|C|8.5|50|2.5|tajada|35|35|175|dm|vegetal|gluten|
pita|Pan pita o wrap integral|C|9|50|4|unidad|60|30|180|dpm|vegetal|gluten|
tortilla|Tortilla de maíz|C|5.7|44.6|2.9|unidad|30|30|180|dpm|vegetal||
galletaarroz|Galleta de arroz inflado|C|8|80|3|unidad|9|9|54|dm|vegetal||
granola|Granola sin azúcar|C|10|60|15|¼ de taza|30|5|80|dm|vegetal|gluten,nueces|
papa|Papa|C|2|18|0.1|papa mediana|100|10|500|p|vegetal||
criolla|Papa criolla|C|2|18|0.1|unidad pequeña|25|25|500|p|vegetal||
batata|Batata|C|1.4|17.7|0.1|taza|150|10|500|p|vegetal||
yuca|Yuca|C|1.4|32|0.3|trozo|80|10|350|p|vegetal||
platano|Plátano maduro|C|1.3|31|0.2|tajada|45|15|315|dp|vegetal||
verde|Plátano verde cocido|C|1|31|0.2|trozo|60|15|300|dp|vegetal||
arracacha|Arracacha o ñame|C|1.2|25|0.2|trozo|80|10|400|p|vegetal||
mazorca|Mazorca o maíz tierno|C|3.4|21|1.5|taza|150|10|350|p|vegetal||
banano|Banano|F|1.1|23|0.3|unidad pequeña|80|40|160|dm|vegetal||
manzana|Manzana|F|0.3|14|0.2|unidad|130|65|195|dm|vegetal||
pera|Pera|F|0.4|15|0.1|unidad|170|85|170|dm|vegetal||
fresas|Fresas|F|0.7|7.7|0.3|taza|150|50|300|dm|vegetal||
arandanos|Arándanos|F|0.7|14.5|0.3|taza|150|50|200|dm|vegetal||
mora|Mora|F|1.4|9.6|0.5|taza|140|35|210|dm|vegetal||
papaya|Papaya|F|0.5|11|0.3|taza|150|50|300|dm|vegetal||
mango|Mango|F|0.8|15|0.4|taza|160|40|240|dm|vegetal||
pina|Piña|F|0.5|13|0.1|taza|160|40|240|dm|vegetal||
mandarina|Mandarina|F|0.8|13|0.3|unidad|90|90|180|dm|vegetal||
naranja|Naranja|F|0.9|12|0.1|unidad|150|75|225|dm|vegetal||
kiwi|Kiwi|F|1.1|15|0.5|unidad|75|75|150|dm|vegetal||
guayaba|Guayaba|F|2.6|14|1|unidad|100|50|200|dm|vegetal||
uvas|Uvas|F|0.7|18|0.2|taza|150|50|200|dm|vegetal||
sandia|Sandía|F|0.6|7.6|0.2|taza|150|50|300|dm|vegetal||
melon|Melón|F|0.8|8.2|0.2|taza|160|40|320|dm|vegetal||
pitahaya|Pitahaya|F|1.2|13|0.4|unidad|150|75|225|dm|vegetal||
datil|Dátiles|F|1.8|75|0.2|unidad|8|8|40|m|vegetal||
brocoli|Brócoli|V|2.4|7.2|0.4|taza|100|50|300|p|vegetal||
coliflor|Coliflor|V|1.8|4.1|0.5|taza|100|50|300|p|vegetal||
espinaca|Espinaca|V|3|3.8|0.3|taza|100|50|300|dp|vegetal||
bokchoy|Bok choy o repollo|V|1.5|4|0.2|taza|100|50|300|p|vegetal||
lechuga|Lechuga|V|1.4|2.9|0.2|taza|50|50|200|p|vegetal||
tomate|Tomate|V|0.9|3.9|0.2|unidad|120|50|240|dp|vegetal||
pepino|Pepino|V|0.7|3.6|0.1|taza|120|50|240|p|vegetal||
zanahoria|Zanahoria|V|0.9|9.6|0.2|unidad|80|50|200|p|vegetal||
pimenton|Pimentón|V|1|6|0.3|taza|120|50|240|dp|vegetal||
cebolla|Cebolla|V|1.1|9.3|0.1|unidad|110|50|150|dp|vegetal||
calabacin|Calabacín|V|1.1|2.7|0.4|taza|120|50|300|p|vegetal||
berenjena|Berenjena|V|0.8|8.7|0.2|taza|100|50|300|p|vegetal||
habichuela|Habichuela|V|1.9|7.9|0.3|taza|125|50|300|p|vegetal||
esparrago|Espárragos|V|2.4|4.1|0.2|taza|130|50|260|p|vegetal||
ahuyama|Ahuyama|V|1|6.5|0.1|taza|150|50|300|p|vegetal||
champinon|Champiñones|V|2.2|5.3|0.5|taza|150|50|300|dp|vegetal||
kimchi|Kimchi o vegetales fermentados|V|1.1|2.4|0.5|½ taza|75|25|150|p|vegetal||
aguacate|Aguacate|G|2|9|15|aguacate|200|25|150|dpm|vegetal||
aceite|Aceite de oliva o canola|G|0|0|100|cucharadita|4|2|24|p|vegetal||
ajonjoli|Aceite de ajonjolí|G|0|0|100|cucharadita|4|2|16|p|vegetal|ajonjoli|
mantequilla|Mantequilla|G|0.9|0.1|81|cucharadita|5|5|15|d|lacteo|leche|
mani|Mantequilla de maní sin azúcar|G|25|20|50|cucharada|15|5|45|dm|vegetal|mani|
manigrano|Maní sin sal|G|24|21|49|puñado|25|5|50|m|vegetal|mani|
almendras|Almendras|G|21|22|50|10 unidades|12|4|48|dm|vegetal|nueces|
nueces|Nueces|G|15|14|65|puñado|25|5|40|dm|vegetal|nueces|
maranon|Marañón|G|18|30|44|puñado|25|5|50|m|vegetal|nueces|
pistacho|Pistacho|G|20|27|45|puñado|25|5|50|m|vegetal|nueces|
chia|Semillas de chía|G|17|42|31|cucharada|12|4|36|dm|vegetal||
linaza|Linaza molida|G|18|29|42|cucharada|10|5|30|dm|vegetal||
calabazasem|Semillas de calabaza|G|30|11|49|cucharada|10|5|40|dpm|vegetal||
tahini|Tahini|G|17|21|54|cucharada|15|5|45|dp|vegetal|ajonjoli|
aceitunas|Aceitunas|G|0.8|6|11|10 unidades|40|20|100|p|vegetal||
chocolate|Chocolate oscuro 70 %|G|7.8|46|43|cuadro|5|5|20|m|vegetal|leche|
`.trim().split("\n").map(l => { const [id,n,g,P,C,G,u,ug,st,mx,t,tipo,al,cr] = l.split("|");
  return {id,n,g,P:+P,C:+C,G:+G,u,ug:+ug,st:+st,mx:+mx,t,tipo,al:al?al.split(","):[],cr:+cr||0}; });

const PATRONES = ["Como de todo","Flexitariana (poca carne)","Pescetariana (pescado, sin carnes)","Ovolactovegetariana","Vegana","Varía según el lugar o la época"];
const EXCEPCIONES = {"Huevo":["huevo"],"Lácteos":["lacteo","lacteosl"],"Pescado y mariscos":["pescado","marisco"],"Pollo":["pollo"],"Carne de res o cerdo":["carne","cerdo"]};
const ALERGENOS = {"Leche":"leche","Huevo":"huevo","Pescado":"pescado","Mariscos":"mariscos","Maní":"mani","Nueces y almendras":"nueces","Soya":"soya","Trigo o gluten":"gluten","Ajonjolí":"ajonjoli"};
/* Devuelve true si el alimento es compatible con el patrón, las excepciones, las alergias y las restricciones */
function permitido(f, p){
  const lista = x => Array.isArray(x) ? x : String(x || "").split(/,\s*/);
  const no = {"Pescetariana (pescado, sin carnes)":["carne","cerdo","pollo"], "Ovolactovegetariana":["carne","cerdo","pollo","pescado","marisco"],
    "Vegana":["carne","cerdo","pollo","pescado","marisco","huevo","lacteo","lacteosl"]}[p.patron] || [];
  const si = lista(p.excepciones).flatMap(x => EXCEPCIONES[x] || []);
  if(no.includes(f.tipo) && !si.includes(f.tipo)) return false;
  if(lista(p.alergias).some(a => f.al.includes(ALERGENOS[a]))) return false;
  const r = lista(p.restricciones);
  if(r.includes("Sin lactosa") && f.tipo === "lacteo") return false;
  if(r.includes("Sin gluten") && f.al.includes("gluten")) return false;
  if((r.includes("Sin cerdo") || r.includes("Halal") || r.includes("Kosher")) && f.tipo === "cerdo") return false;
  if(r.includes("Kosher") && f.tipo === "marisco") return false;
  return true;
}
