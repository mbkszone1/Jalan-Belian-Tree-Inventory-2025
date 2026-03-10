var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_JalanBelian_1 = new ol.format.GeoJSON();
var features_JalanBelian_1 = format_JalanBelian_1.readFeatures(json_JalanBelian_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanBelian_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanBelian_1.addFeatures(features_JalanBelian_1);
var lyr_JalanBelian_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanBelian_1, 
                style: style_JalanBelian_1,
                popuplayertitle: 'Jalan Belian',
                interactive: true,
                title: '<img src="styles/legend/JalanBelian_1.png" /> Jalan Belian'
            });

lyr_GoogleSatelite_0.setVisible(true);lyr_JalanBelian_1.setVisible(true);
var layersList = [lyr_GoogleSatelite_0,lyr_JalanBelian_1];
lyr_JalanBelian_1.set('fieldAliases', {'Code': 'Code', 'Tree Girth': 'Tree Girth', });
lyr_JalanBelian_1.set('fieldImages', {'Code': '', 'Tree Girth': '', });
lyr_JalanBelian_1.set('fieldLabels', {'Code': 'inline label - visible with data', 'Tree Girth': 'no label', });
lyr_JalanBelian_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});