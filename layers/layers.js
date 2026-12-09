var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Edinburghward_1 = new ol.format.GeoJSON();
var features_Edinburghward_1 = format_Edinburghward_1.readFeatures(json_Edinburghward_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Edinburghward_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Edinburghward_1.addFeatures(features_Edinburghward_1);
var lyr_Edinburghward_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Edinburghward_1, 
                style: style_Edinburghward_1,
                popuplayertitle: 'Edinburgh ward',
                interactive: true,
                title: '<img src="styles/legend/Edinburghward_1.png" /> Edinburgh ward'
            });
var format_Edinburghcommunityusespacesservices_2 = new ol.format.GeoJSON();
var features_Edinburghcommunityusespacesservices_2 = format_Edinburghcommunityusespacesservices_2.readFeatures(json_Edinburghcommunityusespacesservices_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Edinburghcommunityusespacesservices_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Edinburghcommunityusespacesservices_2.addFeatures(features_Edinburghcommunityusespacesservices_2);
var lyr_Edinburghcommunityusespacesservices_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Edinburghcommunityusespacesservices_2, 
                style: style_Edinburghcommunityusespacesservices_2,
                popuplayertitle: 'Edinburgh community use spaces - services',
                interactive: true,
                title: '<img src="styles/legend/Edinburghcommunityusespacesservices_2.png" /> Edinburgh community use spaces - services'
            });
var format_Edinburghcommunityservices_3 = new ol.format.GeoJSON();
var features_Edinburghcommunityservices_3 = format_Edinburghcommunityservices_3.readFeatures(json_Edinburghcommunityservices_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Edinburghcommunityservices_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Edinburghcommunityservices_3.addFeatures(features_Edinburghcommunityservices_3);
var lyr_Edinburghcommunityservices_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Edinburghcommunityservices_3, 
                style: style_Edinburghcommunityservices_3,
                popuplayertitle: 'Edinburgh community services',
                interactive: true,
    title: 'Edinburgh community services<br />\
    <img src="styles/legend/Edinburghcommunityservices_3_0.png" /> Adult Learning<br />\
    <img src="styles/legend/Edinburghcommunityservices_3_1.png" /> Early Years<br />\
    <img src="styles/legend/Edinburghcommunityservices_3_2.png" /> Employability<br />\
    <img src="styles/legend/Edinburghcommunityservices_3_3.png" /> Older People\'s Care<br />\
    <img src="styles/legend/Edinburghcommunityservices_3_4.png" /> Support for Carers<br />\
    <img src="styles/legend/Edinburghcommunityservices_3_5.png" /> Uniformed organisations<br />\
    <img src="styles/legend/Edinburghcommunityservices_3_6.png" /> Youth Work and Youth Clubs<br />\
    <img src="styles/legend/Edinburghcommunityservices_3_7.png" /> Other<br />' });
var format_Locationofspace_4 = new ol.format.GeoJSON();
var features_Locationofspace_4 = format_Locationofspace_4.readFeatures(json_Locationofspace_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Locationofspace_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Locationofspace_4.addFeatures(features_Locationofspace_4);
var lyr_Locationofspace_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Locationofspace_4, 
                style: style_Locationofspace_4,
                popuplayertitle: 'Location of space',
                interactive: true,
                title: '<img src="styles/legend/Locationofspace_4.png" /> Location of space'
            });
var format_CECownedspaces_5 = new ol.format.GeoJSON();
var features_CECownedspaces_5 = format_CECownedspaces_5.readFeatures(json_CECownedspaces_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CECownedspaces_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CECownedspaces_5.addFeatures(features_CECownedspaces_5);
var lyr_CECownedspaces_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CECownedspaces_5, 
                style: style_CECownedspaces_5,
                popuplayertitle: 'CEC owned spaces',
                interactive: true,
                title: '<img src="styles/legend/CECownedspaces_5.png" /> CEC owned spaces'
            });
var format_EH1andEH2postaldistricts_6 = new ol.format.GeoJSON();
var features_EH1andEH2postaldistricts_6 = format_EH1andEH2postaldistricts_6.readFeatures(json_EH1andEH2postaldistricts_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EH1andEH2postaldistricts_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EH1andEH2postaldistricts_6.addFeatures(features_EH1andEH2postaldistricts_6);
var lyr_EH1andEH2postaldistricts_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EH1andEH2postaldistricts_6, 
                style: style_EH1andEH2postaldistricts_6,
                popuplayertitle: 'EH1 and EH2 postal districts',
                interactive: true,
                title: '<img src="styles/legend/EH1andEH2postaldistricts_6.png" /> EH1 and EH2 postal districts'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Edinburghward_1.setVisible(true);lyr_Edinburghcommunityusespacesservices_2.setVisible(true);lyr_Edinburghcommunityservices_3.setVisible(true);lyr_Locationofspace_4.setVisible(true);lyr_CECownedspaces_5.setVisible(true);lyr_EH1andEH2postaldistricts_6.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Edinburghward_1,lyr_Edinburghcommunityusespacesservices_2,lyr_Edinburghcommunityservices_3,lyr_Locationofspace_4,lyr_CECownedspaces_5,lyr_EH1andEH2postaldistricts_6];
lyr_Edinburghward_1.set('fieldAliases', {'FID': 'FID', 'WD25CD': 'WD25CD', 'WD25NM': 'Ward name', 'WD25NMW': 'WD25NMW', 'LAD25CD': 'LAD25CD', 'LAD25NM': 'LAD25NM', 'LAD25NMW': 'LAD25NMW', 'BNG_E': 'BNG_E', 'BNG_N': 'BNG_N', 'LONG': 'LONG', 'LAT': 'LAT', 'GlobalID': 'GlobalID', });
lyr_Edinburghcommunityusespacesservices_2.set('fieldAliases', {'Name of Service': 'Name of Service', 'Service Typology': 'Service Typology', 'Organisation Providing Service': 'Organisation Providing Service', 'Associated Space(s)': 'Associated Space(s)', 'Website Link for Service': 'Website Link for Service', 'Contact No. for Service': 'Contact No. for Service', 'Email for Service': 'Email for Service', 'Description of service': 'Description of service', 'Data source': 'Data source', 'Assoc web link': 'Assoc web link', 'Postcode': 'Postcode', 'Ward': 'Ward', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Edinburghcommunityservices_3.set('fieldAliases', {'Name of Service': 'Name of Service', 'Service Typology': 'Service Typology', 'Organisation Providing Service': 'Organisation Providing Service', 'Associated Space(s)': 'Associated Space(s)', 'Website Link for Service': 'Website Link for Service', 'Contact No. for Service': 'Contact No. for Service', 'Email for Service': 'Email for Service', 'Description of service': 'Description of service', 'Data source': 'Data source', 'Assoc web link': 'Assoc web link', 'Postcode': 'Postcode', 'Ward': 'Ward', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Locationofspace_4.set('fieldAliases', {'Space Name': 'Space Name', 'Typology of Space': 'Typology of Space', 'Address - Line 1': 'Address - Line 1', 'Address - Line 2': 'Address - Line 2', 'Postcode': 'Postcode', 'Name of Organisation': 'Name of Organisation', 'Capacity Category': 'Capacity Category', 'Address': 'Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Ward name': 'Ward name', });
lyr_CECownedspaces_5.set('fieldAliases', {'Space name': 'Space name', 'Typology of Space': 'Typology of Space', 'Address - Line 1': 'Address - Line 1', 'Address - Line 2': 'Address - Line 2', 'Postcode': 'Postcode', 'Name of Organisation': 'Name of Organisation', 'Capacity Category': 'Capacity Category', 'CEC Owned (Y/N)': 'CEC Owned (Y/N)', 'CEC Run (Y/N)': 'CEC Run (Y/N)', 'Scot Gov Run (Y/N)': 'Scot Gov Run (Y/N)', 'Address': 'Address', 'Geolocation_Basis': 'Geolocation_Basis', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Ward Name': 'Ward Name', });
lyr_EH1andEH2postaldistricts_6.set('fieldAliases', {'fid': 'fid', 'DistID': 'DistID', 'PostDist': 'PostDist', 'PostArea': 'PostArea', 'DistNum': 'DistNum', 'PCCnt': 'PCCnt', 'AnomCnt': 'AnomCnt', 'RefPC': 'RefPC', 'x': 'x', 'y': 'y', 'Sprawl': 'Sprawl', 'Locale': 'Locale', });
lyr_Edinburghward_1.set('fieldImages', {'FID': 'Range', 'WD25CD': 'TextEdit', 'WD25NM': 'TextEdit', 'WD25NMW': 'TextEdit', 'LAD25CD': 'TextEdit', 'LAD25NM': 'TextEdit', 'LAD25NMW': 'TextEdit', 'BNG_E': 'Range', 'BNG_N': 'Range', 'LONG': 'TextEdit', 'LAT': 'TextEdit', 'GlobalID': 'TextEdit', });
lyr_Edinburghcommunityusespacesservices_2.set('fieldImages', {'Name of Service': 'TextEdit', 'Service Typology': 'TextEdit', 'Organisation Providing Service': 'TextEdit', 'Associated Space(s)': 'TextEdit', 'Website Link for Service': 'TextEdit', 'Contact No. for Service': 'TextEdit', 'Email for Service': 'TextEdit', 'Description of service': 'TextEdit', 'Data source': 'TextEdit', 'Assoc web link': 'TextEdit', 'Postcode': 'TextEdit', 'Ward': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Edinburghcommunityservices_3.set('fieldImages', {'Name of Service': 'TextEdit', 'Service Typology': 'TextEdit', 'Organisation Providing Service': 'TextEdit', 'Associated Space(s)': 'TextEdit', 'Website Link for Service': 'TextEdit', 'Contact No. for Service': 'TextEdit', 'Email for Service': 'TextEdit', 'Description of service': 'TextEdit', 'Data source': 'TextEdit', 'Assoc web link': 'TextEdit', 'Postcode': 'TextEdit', 'Ward': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Locationofspace_4.set('fieldImages', {'Space Name': 'TextEdit', 'Typology of Space': 'TextEdit', 'Address - Line 1': 'TextEdit', 'Address - Line 2': 'TextEdit', 'Postcode': 'TextEdit', 'Name of Organisation': 'TextEdit', 'Capacity Category': 'TextEdit', 'Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Ward name': 'TextEdit', });
lyr_CECownedspaces_5.set('fieldImages', {'Space name': 'TextEdit', 'Typology of Space': 'TextEdit', 'Address - Line 1': 'TextEdit', 'Address - Line 2': 'TextEdit', 'Postcode': 'TextEdit', 'Name of Organisation': 'TextEdit', 'Capacity Category': 'TextEdit', 'CEC Owned (Y/N)': 'TextEdit', 'CEC Run (Y/N)': 'TextEdit', 'Scot Gov Run (Y/N)': 'TextEdit', 'Address': 'TextEdit', 'Geolocation_Basis': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Ward Name': 'TextEdit', });
lyr_EH1andEH2postaldistricts_6.set('fieldImages', {'fid': 'TextEdit', 'DistID': 'TextEdit', 'PostDist': 'TextEdit', 'PostArea': 'TextEdit', 'DistNum': 'TextEdit', 'PCCnt': 'TextEdit', 'AnomCnt': 'TextEdit', 'RefPC': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'Sprawl': 'TextEdit', 'Locale': 'TextEdit', });
lyr_Edinburghward_1.set('fieldLabels', {'FID': 'hidden field', 'WD25CD': 'hidden field', 'WD25NM': 'no label', 'WD25NMW': 'hidden field', 'LAD25CD': 'hidden field', 'LAD25NM': 'hidden field', 'LAD25NMW': 'hidden field', 'BNG_E': 'hidden field', 'BNG_N': 'hidden field', 'LONG': 'hidden field', 'LAT': 'hidden field', 'GlobalID': 'hidden field', });
lyr_Edinburghcommunityusespacesservices_2.set('fieldLabels', {'Name of Service': 'inline label - visible with data', 'Service Typology': 'inline label - visible with data', 'Organisation Providing Service': 'inline label - visible with data', 'Associated Space(s)': 'inline label - visible with data', 'Website Link for Service': 'hidden field', 'Contact No. for Service': 'hidden field', 'Email for Service': 'hidden field', 'Description of service': 'hidden field', 'Data source': 'hidden field', 'Assoc web link': 'hidden field', 'Postcode': 'inline label - visible with data', 'Ward': 'hidden field', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Edinburghcommunityservices_3.set('fieldLabels', {'Name of Service': 'inline label - visible with data', 'Service Typology': 'inline label - visible with data', 'Organisation Providing Service': 'inline label - visible with data', 'Associated Space(s)': 'inline label - visible with data', 'Website Link for Service': 'hidden field', 'Contact No. for Service': 'hidden field', 'Email for Service': 'hidden field', 'Description of service': 'hidden field', 'Data source': 'hidden field', 'Assoc web link': 'hidden field', 'Postcode': 'inline label - visible with data', 'Ward': 'hidden field', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Locationofspace_4.set('fieldLabels', {'Space Name': 'inline label - visible with data', 'Typology of Space': 'inline label - visible with data', 'Address - Line 1': 'hidden field', 'Address - Line 2': 'hidden field', 'Postcode': 'inline label - visible with data', 'Name of Organisation': 'inline label - visible with data', 'Capacity Category': 'inline label - visible with data', 'Address': 'hidden field', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Ward name': 'hidden field', });
lyr_CECownedspaces_5.set('fieldLabels', {'Space name': 'inline label - visible with data', 'Typology of Space': 'inline label - visible with data', 'Address - Line 1': 'hidden field', 'Address - Line 2': 'hidden field', 'Postcode': 'inline label - visible with data', 'Name of Organisation': 'inline label - visible with data', 'Capacity Category': 'inline label - visible with data', 'CEC Owned (Y/N)': 'hidden field', 'CEC Run (Y/N)': 'hidden field', 'Scot Gov Run (Y/N)': 'hidden field', 'Address': 'hidden field', 'Geolocation_Basis': 'hidden field', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Ward Name': 'hidden field', });
lyr_EH1andEH2postaldistricts_6.set('fieldLabels', {'fid': 'no label', 'DistID': 'no label', 'PostDist': 'no label', 'PostArea': 'no label', 'DistNum': 'no label', 'PCCnt': 'no label', 'AnomCnt': 'no label', 'RefPC': 'no label', 'x': 'no label', 'y': 'no label', 'Sprawl': 'no label', 'Locale': 'no label', });
lyr_EH1andEH2postaldistricts_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});