const catalog={S:[
 {sku:'TS002',name:'5-burner grill',kind:'grill',w:1100,d:644,h:1231.5,price:2957},
 {sku:'TS001',name:'Sink + refrigerator',kind:'sink',w:1100,d:600,h:1076,price:2780},
 {sku:'TS003',name:'2-burner corner cabinet',kind:'burner',w:1100,d:649.5,h:878,price:1522}
],TE:[
 {sku:'TE001',name:'Sink cabinet',kind:'teSink',family:'TE',w:1100,d:600,h:1333,price:1502},
 {sku:'TE002',name:'5-burner grill + side burner',kind:'teGrill',family:'TE',w:1100,d:649,h:1223.5,price:2510},
 {sku:'TE004',name:'Corner cart + ice bucket',kind:'teCart',family:'TE',w:600,d:600,h:974,price:694},
 {sku:'TE003',name:'Refrigerator cabinet',kind:'teFridge',family:'TE',w:1100,d:600,h:974,price:1855},
 {sku:'TZ001',name:'Teak side table',kind:'teSideTable',family:'TE',w:47.25*25.4,d:33.5*25.4,h:915,cutout:{w:31.5*25.4,d:17*25.4},price:null}
],TA:[
 {sku:'TA017A01',name:'5-burner grill + side burner',kind:'taGrill',family:'TA',w:1100,d:649,h:1219,price:3015.00},
 {sku:'TA017B01',name:'Sink + refrigerator',kind:'taSink',family:'TA',w:1100,d:600,h:1357,price:3045},
 {sku:'TA017C01',name:'3-drawer corner cabinet',kind:'taDrawer',family:'TA',w:600,d:600,h:974,price:1446},
 {sku:'TA017D01',name:'Kamado cabinet',kind:'taKamado',family:'TA',w:600,d:600,h:974,price:1347}
],TB:[
 {sku:'TB016A01',name:'5-burner grill',kind:'tbGrill',family:'TB',w:876,d:649,h:1225,price:2115.00},
 {sku:'TB016B01',name:'Sink cabinet',kind:'tbSink',family:'TB',w:1100,d:600,h:1357,price:1767},
 {sku:'TB016C01',name:'Beverage refrigerator',kind:'tbFridge',family:'TB',w:550,d:600,h:974,price:1464},
 {sku:'TB016D01',name:'Kamado cabinet with internal drawer',kind:'tbKamado',family:'TB',w:600,d:600,h:974,price:837}
],TD:[
 {sku:'005D02',name:'Beverage refrigerator cabinet',kind:'tdFridge',family:'TD',w:550,d:600,h:917,price:1464},
 {sku:'005E01',name:'Sink cabinet with three drawers',kind:'tdSink',family:'TD',w:550,d:600,h:1293,caseH:917,price:978},
 {sku:'005F05-B',name:'Kamado cabinet with internal drawer',kind:'tdKamado',family:'TD',w:600,d:600,h:917,price:837},
 {sku:'005C',name:'Three-drawer cabinet',kind:'tdPrep',family:'TD',w:550,d:600,h:917,price:780},
 {sku:'019A02',name:'Double-door storage cabinet',kind:'tdStorage',family:'TD',w:800,d:600,h:917,price:924}
],CBU:[
 // Standard modular footprints use the showroom’s 27½-inch countertop depth convention.
 {sku:'WMK-DDC-WG',name:'Double-door storage',kind:'cbcDouble',family:'CBU',w:31*25.4,d:27.5*25.4,h:35.5*25.4,caseD:620,price:1205.61,catalogLabel:'WMK-DDC-WG'},
 {sku:'WMK-SC-WG',name:'Sink cabinet',kind:'cbcSink',family:'CBU',w:31*25.4,d:27.5*25.4,h:35.5*25.4,caseD:620,price:1810.29,catalogLabel:'WMK-SC-WG'},
 {sku:'WMK-SBC-WG',name:'Side burner cabinet only',kind:'cbcSideBurner',family:'CBU',w:31*25.4,d:27.5*25.4,h:35.5*25.4,caseD:620,insertExcluded:true,price:1335.34,catalogLabel:'WMK-SBC-WG'},
 {sku:'WMK-DDFC-WG',name:'Double-door fridge cabinet',kind:'cbcFridge',family:'CBU',w:37*25.4,d:27.5*25.4,h:35.5*25.4,caseD:620,price:2556.27,catalogLabel:'WMK-DDFC-WG'},
 {sku:'WMK-TDC-WG',name:'Triple-drawer cabinet',kind:'cbcDrawer',family:'CBU',w:31*25.4,d:27.5*25.4,h:35.5*25.4,caseD:620,price:1559.00,catalogLabel:'WMK-TDC-WG'},
 {sku:'WMK-PBC-WG',name:'Power burner cabinet only',kind:'cbcPowerBurner',family:'CBU',w:31*25.4,d:27.5*25.4,h:35.5*25.4,caseD:620,insertExcluded:true,price:1289.00,catalogLabel:'WMK-PBC-WG'},
 {sku:'WMK-90C-WG',name:'90° corner cabinet',kind:'cbcCorner',family:'CBU',w:29.6*25.4,d:29.6*25.4,h:35.5*25.4,chamfer:101.6,price:737.54,catalogLabel:'WMK-90C-WG'},
 {sku:'MODULAR-GRILL-32',name:'32″ 4-burner grill + cabinet',kind:'cbcGrill',family:'CBU',w:812.8,d:698.5,caseD:620,h:1240,controls:5,price:2962.04,estimated:true,catalogLabel:'nominal width, verify footprint'},
 {sku:'WMK-4GC-G',name:'34″ 4-burner grill + cabinet',kind:'cbcGrill',family:'CBU',w:863.6,d:698.5,caseD:620,h:1240,controls:5,price:2962.04,catalogLabel:'WMK-4GC-G'},
 {sku:'WMK-5GC-G',name:'42″ 5-burner grill + cabinet',kind:'cbcGrill',family:'CBU',w:1066.8,d:698.5,caseD:620,h:1240,controls:6,price:3675.70,catalogLabel:'WMK-5GC-G'},
 {sku:'CADERO-KAMADO',name:'21″ Kamado (egg) cabinet',kind:'cbcKamado',family:'CBU',w:787.4,d:787.4,eggDia:533.4,h:903,previewHeight:1245,price:null,catalogPage:10,reference:true},
]};
const burnerAddons={
 'WMK-SBC-WG':{sku:'CBAPDSB',name:'Prime double side burner',price:529},
 'WMK-PBC-WG':{sku:'CBAPB.500',name:'Stainless power burner',price:1199}
};
let kamadoGrillPrice=1799;
const tdPizzaAddon={sku:'TBPA02-SS304',name:'Stainless pizza oven',h:1280,price:1896};
const seriesInfo={
 S:{name:'T & S Series',source:'https://www.tfoutdoorkitchens.com/TS-pl08884176.html',straight:[['TS002',0],['TS001',0],['TS003',0]],l:[['TS003',1],['TS001',0],['TS002',0]]},
 TE:{name:'T & E Series',source:'https://www.tfoutdoorkitchens.com/outdoor-kitchen/modular-grill-islands/',straight:[['TE001',0],['TE002',0],['TE004',0],['TE003',0]],l:[['TE001',0],['TE002',0],['TE004',0],['TE003',-1]]},
 TA:{name:'T & A Series',source:'https://www.tfoutdoorkitchens.com/TA-pl00995176.html',straight:[['TA017B01',0],['TA017C01',0],['TA017A01',0],['TA017D01',0,true]],l:[['TA017B01',0],['TA017C01',0],['TA017A01',0],['TA017D01',-1,true]]},
 TB:{name:'T & B Series',source:'https://www.tfoutdoorkitchens.com/TB-pl07884176.html',straight:[['TB016B01',0],['TB016A01',0],['TB016D01',0,true],['TB016C01',0]],l:[['TB016B01',0],['TB016A01',0],['TB016D01',0,true],['TB016C01',-1]]},
 TD:{name:'T & D Series',source:'https://www.tfoutdoorkitchens.com/TD-pl06884176.html',straight:[['005D02',0],['005E01',0],['005F05-B',0,true],['005C',0],['019A02',0,false,true]],l:[['005D02',0],['005E01',0],['005F05-B',0,true],['005C',0],['019A02',-1,false,true]]},
 CBU:{name:'Cadero Custom Stainless',source:'https://www.cadero-china.com/product/free-standing-straight-full-stainless-outdoor-kitchen-cb6',straight:[['WMK-DDFC-WG',0],['WMK-DDC-WG',0],['WMK-5GC-G',0],['WMK-TDC-WG',0],['WMK-SC-WG',0],['WMK-DDC-WG',0]],l:[['WMK-DDFC-WG',0],['WMK-DDC-WG',0],['WMK-5GC-G',0],['WMK-90C-WG',0],['WMK-TDC-WG',-1],['WMK-SC-WG',-1],['WMK-DDC-WG',-1]],all:[['WMK-DDFC-WG',0],['WMK-4GC-G',0],['WMK-DDC-WG',0],['WMK-5GC-G',0],['WMK-SBC-WG',0],['WMK-90C-WG',0],['WMK-TDC-WG',-1],['WMK-SC-WG',-1],['MODULAR-GRILL-32',-1],['WMK-PBC-WG',-1],['CADERO-KAMADO',-1]],photo:[['CADERO-KAMADO',0,true],['WMK-DDFC-WG',0],['WMK-SBC-WG',0],['WMK-5GC-G',0],['WMK-90C-WG',0],['WMK-DDC-WG',-1],['WMK-TDC-WG',-1],['WMK-SC-WG',-1],['WMK-DDC-WG',-1]]}
};
const notes={S:'The supplier catalog calls this the T & S Series. Module names and listed dimensions follow Tenkfong’s TS001, TS002 and TS003 specifications. Shapes use the supplier product photos and the T & S reference on page 7 of the 2026 print catalog; they are not exact scans. Cabinet footprints and corner joins are approximate. Confirm U.S. models, exact fit and clearances before selling.',TE:'Approximate models based on Tenkfong’s TE001–TE004 dimensions and the T & E Series photo on page 8 of the 2026 catalog. Teak side table: 47.25″ × 33.5″ overall with a 31.5″ × 17″ cutout at the front-right corner. These are the measured tabletop dimensions; the support frame is approximate. The teak side table price has not been entered. Confirm U.S. configurations, installation clearances and pricing before ordering.',TA:'Approximate models based on the supplier’s TA017A01–TA017D01 dimensions and product photos. The 22-inch Kamado is a separate appliance, shown for layout preview only. Confirm actual configurations and installation clearances before ordering.',TB:'Approximate renderings based on the TB016 set photos and Tenkfong catalog. The grill (876 × 649 × 1225 mm) and refrigerator cabinet (550 × 600 × 974 mm) use the listed dimensions. The 22-inch Kamado is a separate appliance.',TD:'The priced pieces match the 005 pizza-oven configuration. The oven is listed at 800 × 600 × 1280 mm without the chimney. The pizza oven is an optional add-on for the double-door cabinet. It appears as a separate line only when added. The sink faucet height is illustrative. Confirm installation clearances and availability before ordering.',CBU:'The straight preset is inspired by the Customize Kitchen Cabinets stainless layout on printed pages 21–22 of the supplied Cadero catalog (PDF page 13). The builder uses one module per cabinet function, with three distinct grill widths. The showroom-style layout and installed appliance details are based on catalog photos. It is a visual reference, not a measured installation drawing. Grill and burner choices reflect the standard modular line. The 32″ width is nominal and should be checked before ordering. Appliances are shown for visualization, not as an included bundle. The black Kamado is based on page 10. The L preset uses the five-sided corner shape from page 14 with the same cabinet color as the rest of the layout. The angled corner sets each run back about 4 inches (10.2 cm); verify the actual corner dimensions, appliance clearances and hardware swing before ordering. Cadero countertops are 27½″ deep, except the 31″ × 31″ Kamado cabinet for a 21″ ceramic egg. The 21″ egg grill is listed separately from its cabinet. The egg cabinet aligns along the back of the run and extends 3½″ farther forward. The grill height and unconfirmed cabinet details are illustrative. Confirm cross-series fit and appliance clearances before ordering. The builder shows white or cream countertops and gray or black cabinets. The on-screen colors are approximate. Confirm your measurements before ordering. The price for the 21″ egg cabinet is pending.'};

const modularCabinetOnly=[{sku:'WMK-OP-G',name:'Gray outer panel',price:180.95},{sku:'WMK-32″GC-G',name:'32″ grill cabinet only',price:863.04},{sku:'WMK-4GC-G',name:'34″ grill cabinet only',price:863.04},{sku:'WMK-5GC-G',name:'42″ grill cabinet only',price:946.70}];

if(window.centralPublicPricing&&window.centralPriceValue){for(const m of Object.values(catalog).flat()){const entry=window.centralPublicPricing.modules[m.sku];if(entry){const v=window.centralPriceValue(entry);m.price=v==null?null:v/100;}}}

if(window.centralPublicPricing&&window.centralPriceValue){
 const p=window.centralPublicPricing.appliances,v=window.centralPriceValue;
 const egg=v(p['outdoor-kamado-22']),pizza=v(p['outdoor-pizza-ss']),side=v(p['outdoor-cadero-double-burner']),power=v(p['outdoor-cadero-power-burner']);
 if(p['outdoor-kamado-22'])kamadoGrillPrice=egg==null?null:egg/100;
 if(p['outdoor-pizza-ss'])tdPizzaAddon.price=pizza==null?null:pizza/100;
 if(p['outdoor-cadero-double-burner'])burnerAddons['WMK-SBC-WG'].price=side==null?null:side/100;
 if(p['outdoor-cadero-power-burner'])burnerAddons['WMK-PBC-WG'].price=power==null?null:power/100;
}

if(window.centralPublicPricing?.cabinetOnly&&window.centralPriceValue)for(const m of modularCabinetOnly){const key=m.sku.startsWith('WMK-32')?'WMK-32”GC-G':m.sku,e=window.centralPublicPricing.cabinetOnly[key];if(e){const c=window.centralPriceValue(e);m.price=c==null?null:c/100;}}
