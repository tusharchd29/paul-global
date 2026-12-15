export type Row=[string,string];
export type Grade={spec:string;form:string;pack:string};
export type Product={name:string;category:string;type:string;ec?:string;tagline:string;summary:string;image?:string;notice?:string;sections?:{title:string;body:string}[];composition?:{title:string;rows:Row[]}[];points?:string[];benefits:string[];dosage:string[];presentation?:string;storage?:string;matrix?:{note:string;columns:string[];rows:[string,string,string][]};grades?:Grade[]};

// Raw-material catalogues (enzymes, probiotics, yeast) as listed in the brochure tables.
// One entry per ingredient; where the brochure lists a powder and a water-soluble grade,
// both appear as grades of the same product.
const PACK='25 kg HDPE drum or bag';
const CFU='5 to 20 billion CFU per g';
const range=(a:string,b:string,u:string)=>`${a} to ${b} ${u}`;
// Standard EC (Enzyme Commission) numbers for each enzyme class. Phytase and protease cover
// more than one class, so both common ones are given. Confirm against the supplier's TDS.
const EC:Record<string,string>={Phytase:'3.1.3.8 / 3.1.3.26',Protease:'3.4.21 / 3.4.23 (serine / aspartic)',Cellulase:'3.2.1.4',Amylase:'3.2.1.1',Xylanase:'3.2.1.8',Pectinase:'3.2.1.15',['Beta-glucanase']:'3.2.1.6',Lipase:'3.1.1.3',['Beta-mannanase']:'3.2.1.78',Serratiopeptidase:'3.4.24.40',Tannase:'3.1.1.20',Laccase:'1.10.3.2'};
// Former or trade names buyers still search for.
const AKA:Record<string,string>={'Bacillus coagulans':'Also sold as Lactobacillus sporogenes.','Enterococcus faecalis':'Formerly Streptococcus faecalis.','Lactococcus lactis':'Formerly Streptococcus lactis.','Bifidobacterium animalis subsp. lactis':'Often sold as Bifidobacterium lactis.'};
const ENZYMES:{name:string;summary:string;grades:Grade[]}[]=[
 {name:'Phytase',summary:'Hydrolyses phytate (phytic acid) to release bound phosphorus and minerals from grains and oil seeds.',grades:[{spec:range('100,000','200,000','FTU/g'),form:'Powder',pack:PACK},{spec:range('100,000','200,000','FTU/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Protease',summary:'Hydrolyses proteins into peptides and amino acids, improving protein digestibility.',grades:[{spec:range('100,000','1,000,000','U/g'),form:'Powder',pack:PACK},{spec:range('100,000','1,000,000','U/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Cellulase',summary:'Breaks down cellulose, the main structural polysaccharide of plant cell walls.',grades:[{spec:range('100,000','1,100,000','U/g'),form:'Powder',pack:PACK},{spec:range('100,000','200,000','U/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Amylase',summary:'Hydrolyses starch into dextrins and sugars.',grades:[{spec:range('100,000','600,000','U/g'),form:'Powder',pack:PACK},{spec:range('100,000','200,000','U/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Xylanase',summary:'Breaks down xylan, a major hemicellulose of cereal and plant cell walls.',grades:[{spec:range('100,000','1,200,000','U/g'),form:'Powder',pack:PACK},{spec:range('100,000','200,000','U/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Pectinase',summary:'Breaks down pectin in plant cell walls.',grades:[{spec:range('100,000','1,200,000','U/g'),form:'Powder',pack:PACK},{spec:range('100,000','200,000','U/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Beta-glucanase',summary:'Hydrolyses β-glucans, the soluble fibre found in cereals such as barley and oats.',grades:[{spec:range('100,000','1,500,000','U/g'),form:'Powder',pack:PACK},{spec:range('100,000','200,000','U/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Lipase',summary:'Hydrolyses fats into fatty acids and glycerol.',grades:[{spec:range('100,000','1,000,000','U/g'),form:'Powder',pack:PACK},{spec:range('100,000','200,000','U/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Beta-mannanase',summary:'Hydrolyses β-mannans found in oilseed meals and other plant ingredients.',grades:[{spec:range('100,000','1,000,000','U/g'),form:'Powder',pack:PACK},{spec:range('100,000','200,000','U/g'),form:'Water soluble powder',pack:PACK}]},
 {name:'Serratiopeptidase',summary:'A proteolytic enzyme, supplied as enteric-coated granules.',grades:[{spec:'2,000 U/mg',form:'Enteric coated granules',pack:PACK}]},
 {name:'Tannase',summary:'Hydrolyses tannins (tannic acid) into gallic acid and glucose.',grades:[{spec:'On request',form:'Powder',pack:PACK}]},
 {name:'Laccase',summary:'An oxidative enzyme acting on phenolic compounds.',grades:[{spec:'On request',form:'Powder',pack:PACK}]},
];
const STRAIN_GROUPS:{type:string;summary:string;names:string[]}[]=[
 {type:'Lactic acid bacteria',summary:'A lactic acid–producing strain used in gut-health and probiotic formulations.',names:['Lactobacillus acidophilus','Lactobacillus fermentum','Lactobacillus casei','Lactococcus lactis','Lactobacillus reuteri','Lactobacillus rhamnosus','Lactobacillus rhamnosus GG (LGG)','Lactobacillus bulgaricus','Pediococcus acidilactici','Enterococcus faecium','Enterococcus faecalis','Bifidobacterium bifidum','Bifidobacterium longum','Bifidobacterium infantis','Bifidobacterium animalis subsp. lactis']},
 {type:'Spore-forming bacteria',summary:'A spore-forming strain. Its spores tolerate feed processing and storage well, making these a common choice for feed-applied probiotics.',names:['Bacillus coagulans','Bacillus subtilis','Bacillus licheniformis','Bacillus megaterium','Bacillus amyloliquefaciens','Bacillus firmus','Bacillus mesentericus','Bacillus clausii','Clostridium butyricum']},
 {type:'Water & environmental bacteria',summary:'Used in water-quality, pond-management and waste-treatment microbial programmes.',names:['Nitrosomonas sp.','Nitrobacter sp.','Rhodococcus sp.','Rhodobacter sp.','Pseudomonas putida','Thiobacillus thiooxidans']},
 {type:'Fungal culture',summary:'A fungal culture used as an enzyme-production source or in agricultural biocontrol programmes.',names:['Aspergillus niger','Trichoderma harzianum','Beauveria bassiana','Metarhizium anisopliae']},
];
const YEASTS=['Saccharomyces cerevisiae','Saccharomyces boulardii'];

const gradeTagline=(g:Grade[])=>[...new Set(g.map(x=>x.form))].join(' · ');

// Ingredient catalogues: supplying these to a buyer's specification is the core offer.
export const products:Product[]=[
 ...ENZYMES.map(e=>({name:e.name,category:'Enzymes',type:'Enzyme',ec:EC[e.name],tagline:gradeTagline(e.grades),summary:e.summary,grades:e.grades,benefits:[],dosage:[]})),
 ...STRAIN_GROUPS.flatMap(g=>g.names.map(name=>({name,category:'Probiotics',type:g.type,tagline:'Water soluble powder',summary:AKA[name]?`${g.summary} ${AKA[name]}`:g.summary,grades:[{spec:CFU,form:'Water soluble powder',pack:PACK}],benefits:[],dosage:[]}))),
 ...YEASTS.map(name=>({name,category:'Yeast',type:'Yeast culture',tagline:'Water soluble powder · Powder',summary:'A live yeast culture supplied as a standalone raw material for probiotic and feed formulations.',grades:[{spec:CFU,form:'Water soluble powder',pack:PACK},{spec:CFU,form:'Powder',pack:PACK}],benefits:[],dosage:[]})),
];
export const categories=[...new Set(products.map(p=>p.category))];
export const categoryMeta:Record<string,{label:string;intro:string}>={
 'Enzymes':{label:'Enzymes',intro:'Enzymes in powder and water-soluble grades: phytase, protease, carbohydrases, lipase and specialty activities, for feed, food and industrial use, to your required specification.'},
 'Probiotics':{label:'Probiotics & cultures',intro:'Lactic acid, spore-forming, environmental and fungal strains at 5 to 20 billion CFU per gram, available as standalone raw materials.'},
 'Yeast':{label:'Yeast',intro:'Saccharomyces cerevisiae and Saccharomyces boulardii cultures in water-soluble and standard powder grades.'},
};
export function slugify(v:string){return v.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')}
export function productSlug(p:Product){return `${slugify(p.category)}--${slugify(p.name)}`}
export function getProduct(slug:string){return products.find(p=>productSlug(p)===slug)}
