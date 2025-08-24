var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_20192020RevenueGrowthDebt_1 = new ol.format.GeoJSON();
var features_20192020RevenueGrowthDebt_1 = format_20192020RevenueGrowthDebt_1.readFeatures(json_20192020RevenueGrowthDebt_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_20192020RevenueGrowthDebt_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_20192020RevenueGrowthDebt_1.addFeatures(features_20192020RevenueGrowthDebt_1);
var lyr_20192020RevenueGrowthDebt_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_20192020RevenueGrowthDebt_1, 
                style: style_20192020RevenueGrowthDebt_1,
                popuplayertitle: '2019-2020 Revenue Growth+Debt',
                interactive: true,
    title: '2019-2020 Revenue Growth+Debt<br />\
    <img src="styles/legend/20192020RevenueGrowthDebt_1_0.png" /> No Debt, No Revenue Growth<br />\
    <img src="styles/legend/20192020RevenueGrowthDebt_1_1.png" /> No Debt, Yes Revenue Growth<br />\
    <img src="styles/legend/20192020RevenueGrowthDebt_1_2.png" /> No Information Provided<br />\
    <img src="styles/legend/20192020RevenueGrowthDebt_1_3.png" /> Yes Debt, No Revenue Growth<br />\
    <img src="styles/legend/20192020RevenueGrowthDebt_1_4.png" /> Yes Debt, Yes Revenue Growth<br />' });
var format_20202021RevenueGrowthDebt_2 = new ol.format.GeoJSON();
var features_20202021RevenueGrowthDebt_2 = format_20202021RevenueGrowthDebt_2.readFeatures(json_20202021RevenueGrowthDebt_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_20202021RevenueGrowthDebt_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_20202021RevenueGrowthDebt_2.addFeatures(features_20202021RevenueGrowthDebt_2);
var lyr_20202021RevenueGrowthDebt_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_20202021RevenueGrowthDebt_2, 
                style: style_20202021RevenueGrowthDebt_2,
                popuplayertitle: '2020-2021 Revenue Growth+Debt',
                interactive: true,
    title: '2020-2021 Revenue Growth+Debt<br />\
    <img src="styles/legend/20202021RevenueGrowthDebt_2_0.png" /> No Debt, No Revenue Growth<br />\
    <img src="styles/legend/20202021RevenueGrowthDebt_2_1.png" /> No Debt, Yes Revenue Growth<br />\
    <img src="styles/legend/20202021RevenueGrowthDebt_2_2.png" /> No Information Provided<br />\
    <img src="styles/legend/20202021RevenueGrowthDebt_2_3.png" /> Yes Debt, No Revenue Growth<br />\
    <img src="styles/legend/20202021RevenueGrowthDebt_2_4.png" /> Yes Debt, Yes Revenue Growth<br />' });
var format_20212022RevenueGrowthDebt_3 = new ol.format.GeoJSON();
var features_20212022RevenueGrowthDebt_3 = format_20212022RevenueGrowthDebt_3.readFeatures(json_20212022RevenueGrowthDebt_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_20212022RevenueGrowthDebt_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_20212022RevenueGrowthDebt_3.addFeatures(features_20212022RevenueGrowthDebt_3);
var lyr_20212022RevenueGrowthDebt_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_20212022RevenueGrowthDebt_3, 
                style: style_20212022RevenueGrowthDebt_3,
                popuplayertitle: '2021-2022 Revenue Growth+Debt',
                interactive: true,
    title: '2021-2022 Revenue Growth+Debt<br />\
    <img src="styles/legend/20212022RevenueGrowthDebt_3_0.png" /> No Debt, No Revenue Growth<br />\
    <img src="styles/legend/20212022RevenueGrowthDebt_3_1.png" /> No Debt, Yes Revenue Growth<br />\
    <img src="styles/legend/20212022RevenueGrowthDebt_3_2.png" /> No Information Provided<br />\
    <img src="styles/legend/20212022RevenueGrowthDebt_3_3.png" /> Yes Debt, No Revenue Growth<br />\
    <img src="styles/legend/20212022RevenueGrowthDebt_3_4.png" /> Yes Debt, Yes Revenue Growth<br />' });
var format_20222023RevenueGrowthDebt_4 = new ol.format.GeoJSON();
var features_20222023RevenueGrowthDebt_4 = format_20222023RevenueGrowthDebt_4.readFeatures(json_20222023RevenueGrowthDebt_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_20222023RevenueGrowthDebt_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_20222023RevenueGrowthDebt_4.addFeatures(features_20222023RevenueGrowthDebt_4);
var lyr_20222023RevenueGrowthDebt_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_20222023RevenueGrowthDebt_4, 
                style: style_20222023RevenueGrowthDebt_4,
                popuplayertitle: '2022-2023 Revenue Growth+Debt',
                interactive: true,
    title: '2022-2023 Revenue Growth+Debt<br />\
    <img src="styles/legend/20222023RevenueGrowthDebt_4_0.png" /> No Debt, No Revenue Growth<br />\
    <img src="styles/legend/20222023RevenueGrowthDebt_4_1.png" /> No Debt, Yes Revenue Growth<br />\
    <img src="styles/legend/20222023RevenueGrowthDebt_4_2.png" /> No Information Provided<br />\
    <img src="styles/legend/20222023RevenueGrowthDebt_4_3.png" /> Yes Debt, No Revenue Growth<br />\
    <img src="styles/legend/20222023RevenueGrowthDebt_4_4.png" /> Yes Debt, Yes Revenue Growth<br />' });
var format_20232024RevenueGrowthDebt_5 = new ol.format.GeoJSON();
var features_20232024RevenueGrowthDebt_5 = format_20232024RevenueGrowthDebt_5.readFeatures(json_20232024RevenueGrowthDebt_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_20232024RevenueGrowthDebt_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_20232024RevenueGrowthDebt_5.addFeatures(features_20232024RevenueGrowthDebt_5);
var lyr_20232024RevenueGrowthDebt_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_20232024RevenueGrowthDebt_5, 
                style: style_20232024RevenueGrowthDebt_5,
                popuplayertitle: '2023-2024 Revenue Growth+Debt',
                interactive: true,
    title: '2023-2024 Revenue Growth+Debt<br />\
    <img src="styles/legend/20232024RevenueGrowthDebt_5_0.png" /> No Debt, No Revenue Growth<br />\
    <img src="styles/legend/20232024RevenueGrowthDebt_5_1.png" /> No Debt, Yes Revenue Growth<br />\
    <img src="styles/legend/20232024RevenueGrowthDebt_5_2.png" /> No Information Provided<br />\
    <img src="styles/legend/20232024RevenueGrowthDebt_5_3.png" /> Yes Debt, No Revenue Growth<br />\
    <img src="styles/legend/20232024RevenueGrowthDebt_5_4.png" /> Yes Debt, Yes Revenue Growth<br />' });
var format_20242025RevenueGrowthDebt_6 = new ol.format.GeoJSON();
var features_20242025RevenueGrowthDebt_6 = format_20242025RevenueGrowthDebt_6.readFeatures(json_20242025RevenueGrowthDebt_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_20242025RevenueGrowthDebt_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_20242025RevenueGrowthDebt_6.addFeatures(features_20242025RevenueGrowthDebt_6);
var lyr_20242025RevenueGrowthDebt_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_20242025RevenueGrowthDebt_6, 
                style: style_20242025RevenueGrowthDebt_6,
                popuplayertitle: '2024-2025 Revenue Growth+Debt',
                interactive: true,
    title: '2024-2025 Revenue Growth+Debt<br />\
    <img src="styles/legend/20242025RevenueGrowthDebt_6_0.png" /> No Debt, No Revenue Growth<br />\
    <img src="styles/legend/20242025RevenueGrowthDebt_6_1.png" /> No Debt,Yes Revenue Growth<br />\
    <img src="styles/legend/20242025RevenueGrowthDebt_6_2.png" /> No Information Provided<br />\
    <img src="styles/legend/20242025RevenueGrowthDebt_6_3.png" /> Yes Debt, No Revenue Growth<br />\
    <img src="styles/legend/20242025RevenueGrowthDebt_6_4.png" /> Yes Debt,Yes Revenue Growth<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_20192020RevenueGrowthDebt_1.setVisible(false);lyr_20202021RevenueGrowthDebt_2.setVisible(false);lyr_20212022RevenueGrowthDebt_3.setVisible(false);lyr_20222023RevenueGrowthDebt_4.setVisible(false);lyr_20232024RevenueGrowthDebt_5.setVisible(false);lyr_20242025RevenueGrowthDebt_6.setVisible(false);
var layersList = [lyr_OpenStreetMap_0,lyr_20192020RevenueGrowthDebt_1,lyr_20202021RevenueGrowthDebt_2,lyr_20212022RevenueGrowthDebt_3,lyr_20222023RevenueGrowthDebt_4,lyr_20232024RevenueGrowthDebt_5,lyr_20242025RevenueGrowthDebt_6];
lyr_20192020RevenueGrowthDebt_1.set('fieldAliases', {'Nonprofit_ID': 'Nonprofit_ID', 'Year': 'Year', 'Debt+Revenue Growth': 'Debt+Revenue Growth', 'Staff Compensation': 'Staff Compensation', 'Revenue Growth': 'Revenue Growth', 'Address': 'Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_20202021RevenueGrowthDebt_2.set('fieldAliases', {'Nonprofit_ID': 'Nonprofit_ID', 'Year': 'Year', 'Debt+Revenue Growth': 'Debt+Revenue Growth', 'Staff Compensation': 'Staff Compensation', 'Revenue Growth': 'Revenue Growth', 'Address': 'Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_20212022RevenueGrowthDebt_3.set('fieldAliases', {'Nonprofit_ID': 'Nonprofit_ID', 'Year': 'Year', 'Debt+Revenue Growth': 'Debt+Revenue Growth', 'Staff Compensation': 'Staff Compensation', 'Revenue Growth': 'Revenue Growth', 'Address': 'Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_20222023RevenueGrowthDebt_4.set('fieldAliases', {'Nonprofit_ID': 'Nonprofit_ID', 'Year': 'Year', 'Debt+Revenue Growth': 'Debt+Revenue Growth', 'Staff Compensation': 'Staff Compensation', 'Revenue Growth': 'Revenue Growth', 'Address': 'Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_20232024RevenueGrowthDebt_5.set('fieldAliases', {'Nonprofit_ID': 'Nonprofit_ID', 'Year': 'Year', 'Debt+Revenue Growth': 'Debt+Revenue Growth', 'Staff Compensation': 'Staff Compensation', 'Revenue Growth': 'Revenue Growth', 'Address': 'Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_20242025RevenueGrowthDebt_6.set('fieldAliases', {'Nonprofit_ID': 'Nonprofit_ID', 'Year': 'Year', 'Debt+Revenue Growth': 'Debt+Revenue Growth', 'Staff Compensation': 'Staff Compensation', 'Revenue Growth': 'Revenue Growth', 'Address': 'Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_20192020RevenueGrowthDebt_1.set('fieldImages', {'Nonprofit_ID': 'TextEdit', 'Year': 'TextEdit', 'Debt+Revenue Growth': 'TextEdit', 'Staff Compensation': 'TextEdit', 'Revenue Growth': 'TextEdit', 'Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_20202021RevenueGrowthDebt_2.set('fieldImages', {'Nonprofit_ID': 'TextEdit', 'Year': 'TextEdit', 'Debt+Revenue Growth': 'TextEdit', 'Staff Compensation': 'TextEdit', 'Revenue Growth': 'TextEdit', 'Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_20212022RevenueGrowthDebt_3.set('fieldImages', {'Nonprofit_ID': 'TextEdit', 'Year': 'TextEdit', 'Debt+Revenue Growth': 'TextEdit', 'Staff Compensation': 'TextEdit', 'Revenue Growth': 'TextEdit', 'Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_20222023RevenueGrowthDebt_4.set('fieldImages', {'Nonprofit_ID': 'TextEdit', 'Year': 'TextEdit', 'Debt+Revenue Growth': 'TextEdit', 'Staff Compensation': 'TextEdit', 'Revenue Growth': 'TextEdit', 'Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_20232024RevenueGrowthDebt_5.set('fieldImages', {'Nonprofit_ID': 'TextEdit', 'Year': 'TextEdit', 'Debt+Revenue Growth': 'TextEdit', 'Staff Compensation': 'TextEdit', 'Revenue Growth': 'TextEdit', 'Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_20242025RevenueGrowthDebt_6.set('fieldImages', {'Nonprofit_ID': 'TextEdit', 'Year': 'TextEdit', 'Debt+Revenue Growth': 'TextEdit', 'Staff Compensation': 'TextEdit', 'Revenue Growth': 'TextEdit', 'Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_20192020RevenueGrowthDebt_1.set('fieldLabels', {'Nonprofit_ID': 'no label', 'Year': 'no label', 'Debt+Revenue Growth': 'no label', 'Staff Compensation': 'inline label - visible with data', 'Revenue Growth': 'no label', 'Address': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_20202021RevenueGrowthDebt_2.set('fieldLabels', {'Nonprofit_ID': 'no label', 'Year': 'no label', 'Debt+Revenue Growth': 'no label', 'Staff Compensation': 'inline label - visible with data', 'Revenue Growth': 'no label', 'Address': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_20212022RevenueGrowthDebt_3.set('fieldLabels', {'Nonprofit_ID': 'no label', 'Year': 'no label', 'Debt+Revenue Growth': 'no label', 'Staff Compensation': 'inline label - visible with data', 'Revenue Growth': 'no label', 'Address': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_20222023RevenueGrowthDebt_4.set('fieldLabels', {'Nonprofit_ID': 'no label', 'Year': 'no label', 'Debt+Revenue Growth': 'no label', 'Staff Compensation': 'inline label - visible with data', 'Revenue Growth': 'no label', 'Address': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_20232024RevenueGrowthDebt_5.set('fieldLabels', {'Nonprofit_ID': 'no label', 'Year': 'no label', 'Debt+Revenue Growth': 'no label', 'Staff Compensation': 'inline label - visible with data', 'Revenue Growth': 'no label', 'Address': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_20242025RevenueGrowthDebt_6.set('fieldLabels', {'Nonprofit_ID': 'no label', 'Year': 'no label', 'Debt+Revenue Growth': 'no label', 'Staff Compensation': 'inline label - visible with data', 'Revenue Growth': 'no label', 'Address': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_20242025RevenueGrowthDebt_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});