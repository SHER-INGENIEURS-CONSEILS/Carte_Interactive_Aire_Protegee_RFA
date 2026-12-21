var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Limite_RFA_1 = new ol.format.GeoJSON();
var features_Limite_RFA_1 = format_Limite_RFA_1.readFeatures(json_Limite_RFA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Limite_RFA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limite_RFA_1.addFeatures(features_Limite_RFA_1);
var lyr_Limite_RFA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limite_RFA_1, 
                style: style_Limite_RFA_1,
                popuplayertitle: 'Limite_RFA',
                interactive: true,
                title: '<img src="styles/legend/Limite_RFA_1.png" /> Limite_RFA'
            });
var format_P_Sud_Reouverture_RFA_2 = new ol.format.GeoJSON();
var features_P_Sud_Reouverture_RFA_2 = format_P_Sud_Reouverture_RFA_2.readFeatures(json_P_Sud_Reouverture_RFA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_P_Sud_Reouverture_RFA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_P_Sud_Reouverture_RFA_2.addFeatures(features_P_Sud_Reouverture_RFA_2);
var lyr_P_Sud_Reouverture_RFA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_P_Sud_Reouverture_RFA_2, 
                style: style_P_Sud_Reouverture_RFA_2,
                popuplayertitle: 'P_Sud_Reouverture_RFA',
                interactive: true,
                title: '<img src="styles/legend/P_Sud_Reouverture_RFA_2.png" /> P_Sud_Reouverture_RFA'
            });
var format_Pistes_RFA_3 = new ol.format.GeoJSON();
var features_Pistes_RFA_3 = format_Pistes_RFA_3.readFeatures(json_Pistes_RFA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pistes_RFA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pistes_RFA_3.addFeatures(features_Pistes_RFA_3);
var lyr_Pistes_RFA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pistes_RFA_3, 
                style: style_Pistes_RFA_3,
                popuplayertitle: 'Pistes_RFA',
                interactive: true,
    title: 'Pistes_RFA<br />\
    <img src="styles/legend/Pistes_RFA_3_0.png" /> P01<br />\
    <img src="styles/legend/Pistes_RFA_3_1.png" /> P02<br />\
    <img src="styles/legend/Pistes_RFA_3_2.png" /> P03<br />\
    <img src="styles/legend/Pistes_RFA_3_3.png" /> P04<br />\
    <img src="styles/legend/Pistes_RFA_3_4.png" /> P05<br />\
    <img src="styles/legend/Pistes_RFA_3_5.png" /> P06<br />\
    <img src="styles/legend/Pistes_RFA_3_6.png" /> P07<br />' });
var format_BD_Terrain_RFA_4 = new ol.format.GeoJSON();
var features_BD_Terrain_RFA_4 = format_BD_Terrain_RFA_4.readFeatures(json_BD_Terrain_RFA_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BD_Terrain_RFA_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BD_Terrain_RFA_4.addFeatures(features_BD_Terrain_RFA_4);
var lyr_BD_Terrain_RFA_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BD_Terrain_RFA_4, 
                style: style_BD_Terrain_RFA_4,
                popuplayertitle: 'BD_Terrain_RFA',
                interactive: true,
                title: '<img src="styles/legend/BD_Terrain_RFA_4.png" /> BD_Terrain_RFA'
            });
var group_RFA = new ol.layer.Group({
                                layers: [lyr_Limite_RFA_1,lyr_P_Sud_Reouverture_RFA_2,lyr_Pistes_RFA_3,lyr_BD_Terrain_RFA_4,],
                                fold: 'open',
                                title: 'RFA'});

lyr_GoogleHybrid_0.setVisible(true);lyr_Limite_RFA_1.setVisible(true);lyr_P_Sud_Reouverture_RFA_2.setVisible(true);lyr_Pistes_RFA_3.setVisible(true);lyr_BD_Terrain_RFA_4.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,group_RFA];
lyr_Limite_RFA_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_P_Sud_Reouverture_RFA_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'l': 'l', });
lyr_Pistes_RFA_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'long': 'long', });
lyr_BD_Terrain_RFA_4.set('fieldAliases', {'parc': 'parc', 'piste': 'piste', 'code_unique': 'code_unique', 'nom_visite': 'nom_visite', 'observations': 'observations', 'interventions': 'interventions', 'x': 'x', 'y': 'y', 'photo 1': 'photo 1', 'photo 2': 'photo 2', });
lyr_Limite_RFA_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_P_Sud_Reouverture_RFA_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'l': 'TextEdit', });
lyr_Pistes_RFA_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'long': 'TextEdit', });
lyr_BD_Terrain_RFA_4.set('fieldImages', {'parc': 'TextEdit', 'piste': 'TextEdit', 'code_unique': 'TextEdit', 'nom_visite': 'TextEdit', 'observations': 'TextEdit', 'interventions': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'photo 1': 'ExternalResource', 'photo 2': 'ExternalResource', });
lyr_Limite_RFA_1.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_P_Sud_Reouverture_RFA_2.set('fieldLabels', {'fid': 'no label', 'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'l': 'hidden field', });
lyr_Pistes_RFA_3.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'long': 'header label - always visible', });
lyr_BD_Terrain_RFA_4.set('fieldLabels', {'parc': 'header label - always visible', 'piste': 'header label - always visible', 'code_unique': 'header label - always visible', 'nom_visite': 'inline label - always visible', 'observations': 'header label - always visible', 'interventions': 'header label - always visible', 'x': 'header label - always visible', 'y': 'header label - always visible', 'photo 1': 'header label - always visible', 'photo 2': 'header label - visible with data', });
lyr_BD_Terrain_RFA_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});