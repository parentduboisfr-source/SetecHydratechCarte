var wms_layers = [];

var lyr_Scan25_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://mapsref.brgm.fr/wxs/refcom-brgm/refign",
                              attributions: ' ',
                              params: {
                                "LAYERS": "FXX_SCAN25TOPO",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Scan25',
                            popuplayertitle: 'Scan25',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Scan25_0, 0]);
var lyr_Scan100_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://mapsref.brgm.fr/wxs/refcom-brgm/refign",
                              attributions: ' ',
                              params: {
                                "LAYERS": "FXX_SCAN100",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Scan100',
                            popuplayertitle: 'Scan100',
                            type: '',
                            opacity: 0.349020,
                            
                            
                          });
              wms_layers.push([lyr_Scan100_1, 0]);

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Limitesmodles_3 = new ol.format.GeoJSON();
var features_Limitesmodles_3 = format_Limitesmodles_3.readFeatures(json_Limitesmodles_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Limitesmodles_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limitesmodles_3.addFeatures(features_Limitesmodles_3);
var lyr_Limitesmodles_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limitesmodles_3, 
                style: style_Limitesmodles_3,
                popuplayertitle: 'Limites modèles',
                interactive: true,
    title: 'Limites modèles<br />\
    <img src="styles/legend/Limitesmodles_3_0.png" /> Longueil_ISDI_Hydro<br />\
    <img src="styles/legend/Limitesmodles_3_1.png" /> 24537_oise_aronde<br />\
    <img src="styles/legend/Limitesmodles_3_2.png" /> 35242_ALIZAY_CARRIERE_CEMEX<br />\
    <img src="styles/legend/Limitesmodles_3_3.png" /> BASSE MOE SITE PILOTE<br />\
    <img src="styles/legend/Limitesmodles_3_4.png" /> BRETIGNY_RNF<br />\
    <img src="styles/legend/Limitesmodles_3_5.png" /> Cemex projet Chatenay<br />\
    <img src="styles/legend/Limitesmodles_3_6.png" /> CEMEX_Marolles_ISDI<br />\
    <img src="styles/legend/Limitesmodles_3_7.png" /> CEMEX_PLAN_SCHMITT<br />\
    <img src="styles/legend/Limitesmodles_3_8.png" /> CLEON_Carri�re_Hyd_Hydro<br />\
    <img src="styles/legend/Limitesmodles_3_9.png" /> CNV-Ouest<br />\
    <img src="styles/legend/Limitesmodles_3_10.png" /> GREUZAT_Misy_ISDI<br />\
    <img src="styles/legend/Limitesmodles_3_11.png" /> ile de Monsieur<br />\
    <img src="styles/legend/Limitesmodles_3_12.png" /> PPCI Forum des Halles<br />\
    <img src="styles/legend/Limitesmodles_3_13.png" /> Rivecourt<br />\
    <img src="styles/legend/Limitesmodles_3_14.png" /> RQIOM CHEVENON<br />\
    <img src="styles/legend/Limitesmodles_3_15.png" /> Villeneuce-Guyard carri�re<br />\
    <img src="styles/legend/Limitesmodles_3_16.png" /> Barbuise<br />\
    <img src="styles/legend/Limitesmodles_3_17.png" /> Crau<br />\
    <img src="styles/legend/Limitesmodles_3_18.png" /> Herm�<br />\
    <img src="styles/legend/Limitesmodles_3_19.png" /> Marseille<br />\
    <img src="styles/legend/Limitesmodles_3_20.png" /> Nice<br />\
    <img src="styles/legend/Limitesmodles_3_21.png" /> Paris L14S<br />\
    <img src="styles/legend/Limitesmodles_3_22.png" /> Paris L15ES<br />\
    <img src="styles/legend/Limitesmodles_3_23.png" /> Paris L15O<br />\
    <img src="styles/legend/Limitesmodles_3_24.png" /> Toussacq<br />\
    <img src="styles/legend/Limitesmodles_3_25.png" /> Vimpelles<br />' });
var group_Limitesmodles = new ol.layer.Group({
                                layers: [lyr_Limitesmodles_3,],
                                fold: 'open',
                                title: 'Limites modèles'});
var group_Hydrographie = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Hydrographie'});
var group_Fonddecartes = new ol.layer.Group({
                                layers: [lyr_GoogleSatellite_2,],
                                fold: 'open',
                                title: 'Fond de cartes'});
var group_Zonesdeprotection = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Zones de protection'});
var group_Natura2000 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Natura2000'});
var group_Znieff = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Znieff'});
var group_Zoneshumides = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Zones humides'});
var group_Cadastre = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Cadastre'});
var group_ScanIGN = new ol.layer.Group({
                                layers: [lyr_Scan25_0,lyr_Scan100_1,],
                                fold: 'open',
                                title: 'Scan IGN'});
var group_Cartegologique = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Carte géologique'});

lyr_Scan25_0.setVisible(true);lyr_Scan100_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_Limitesmodles_3.setVisible(true);
var layersList = [group_ScanIGN,group_Fonddecartes,group_Limitesmodles];
lyr_Limitesmodles_3.set('fieldAliases', {'N�Affaire': 'N�Affaire', 'Nom Affair': 'Nom Affair', 'Commune': 'Commune', 'Stockage': 'Stockage', 'Logiciel': 'Logiciel', 'Remarques': 'Remarques', });
lyr_Limitesmodles_3.set('fieldImages', {'N�Affaire': 'Range', 'Nom Affair': 'TextEdit', 'Commune': 'TextEdit', 'Stockage': 'TextEdit', 'Logiciel': 'TextEdit', 'Remarques': 'TextEdit', });
lyr_Limitesmodles_3.set('fieldLabels', {'N�Affaire': 'no label', 'Nom Affair': 'no label', 'Commune': 'no label', 'Stockage': 'no label', 'Logiciel': 'no label', 'Remarques': 'no label', });
lyr_Limitesmodles_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});