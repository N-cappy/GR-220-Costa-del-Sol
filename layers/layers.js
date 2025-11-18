ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-1297777.705245, 4969001.341675, -754124.148683, 5252687.927036]);
var wms_layers = [];

var lyr_lab7map_NicholasCapille_modified_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'lab7map_NicholasCapille_modified<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/lab7map_NicholasCapille_modified_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1202109.729287, 4975755.784183, -849792.124641, 5245933.484528]
        })
    });

lyr_lab7map_NicholasCapille_modified_0.setVisible(true);
var layersList = [lyr_lab7map_NicholasCapille_modified_0];
