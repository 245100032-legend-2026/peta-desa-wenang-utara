var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_jln_1 = new ol.format.GeoJSON();
var features_jln_1 = format_jln_1.readFeatures(json_jln_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jln_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jln_1.addFeatures(features_jln_1);
var lyr_jln_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jln_1, 
                style: style_jln_1,
                popuplayertitle: 'jln',
                interactive: true,
                title: '<img src="styles/legend/jln_1.png" /> jln'
            });
var format_gang_2 = new ol.format.GeoJSON();
var features_gang_2 = format_gang_2.readFeatures(json_gang_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gang_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gang_2.addFeatures(features_gang_2);
var lyr_gang_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gang_2, 
                style: style_gang_2,
                popuplayertitle: 'gang',
                interactive: true,
                title: '<img src="styles/legend/gang_2.png" /> gang'
            });
var format_bangunan_3 = new ol.format.GeoJSON();
var features_bangunan_3 = format_bangunan_3.readFeatures(json_bangunan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_3.addFeatures(features_bangunan_3);
var lyr_bangunan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_3, 
                style: style_bangunan_3,
                popuplayertitle: 'bangunan',
                interactive: true,
                title: '<img src="styles/legend/bangunan_3.png" /> bangunan'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_jln_1.setVisible(true);lyr_gang_2.setVisible(true);lyr_bangunan_3.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_jln_1,lyr_gang_2,lyr_bangunan_3];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jln_1.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_gang_2.set('fieldAliases', {'id': 'id', 'gang': 'gang', });
lyr_bangunan_3.set('fieldAliases', {'id': 'id', 'bangunan': 'bangunan', 'foto': 'foto', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jln_1.set('fieldImages', {'id': 'TextEdit', 'jln': 'TextEdit', });
lyr_gang_2.set('fieldImages', {'id': 'TextEdit', 'gang': 'TextEdit', });
lyr_bangunan_3.set('fieldImages', {'id': 'TextEdit', 'bangunan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jln_1.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_gang_2.set('fieldLabels', {'id': 'no label', 'gang': 'no label', });
lyr_bangunan_3.set('fieldLabels', {'id': 'no label', 'bangunan': 'no label', 'foto': 'no label', });
lyr_bangunan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});