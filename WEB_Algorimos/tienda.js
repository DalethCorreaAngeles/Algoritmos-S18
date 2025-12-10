// tienda.js - Funcionalidades para la tienda AGLOME

// Datos de productos (simulados - luego vendrán de Python)
const productos = [
    {
        id: 1,
        nombre: "ACCESORIO LEO P/PUERTA C/2 PILAS",
        img: "https://westor.pe/wp-content/uploads/2019/06/Portapilas-de-2-pilas-P-2AA.jpg",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 3.5,
        precioMinimo: 3.5,
        categoria: "accesorios"
    },
    {
        id: 2,
        nombre: "ACEITE AFLOJATODO 235ML 13469",
        img: "https://plazavea.vteximg.com.br/arquivos/ids/7136343-450-450/imageUrl_1.jpg?v=637813100985500000",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 8,
        precioMinimo: 7.5,
        categoria: "lubricantes"
    },
    {
        id: 3,
        nombre: "ACEITE AFLOJATODO 400ML 13471",
        img: "https://cahema.pe/42167-large_default/aceite-aflojador-400ml-truper-13471.webp",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 10.5,
        precioMinimo: 10,
        categoria: "lubricantes"
    },
    {
        id: 4,
        nombre: "ACEITE AFLOJATODO EN AEROSOL DE 110 ML T13468",
        img: "https://oechsle.vteximg.com.br/arquivos/ids/22498090-1000-1000/imageUrl_1.jpg?v=638959753861230000",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 7.5,
        precioMinimo: 7,
        categoria: "lubricantes"
    },
    {
        id: 5,
        nombre: "ACEITE MULTIUSOS, 30ML (lOZ) T16711",
        img: "https://www.cuchilleria-alvarez.com/26252-thickbox_default/aceite-multiusos-truper-30ml.jpg",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 5,
        precioMinimo: 4.8,
        categoria: "lubricantes"
    },
    {
        id: 6,
        nombre: "ADAPTADOR UNIV. STD HEXAGONAL 1/4 2608522321",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/2608522321-000_01.jpg",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 28.5,
        precioMinimo: 26,
        categoria: "herramientas"
    },
    {
        id: 7,
        nombre: "ALICATE DE CORTE 6\" 1400108140070",
        img: "https://cahema.pe/75211-home_default/alicate-de-corte-6-kamasa-km003.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 6.5,
        precioMinimo: 6.3,
        categoria: "herramientas"
    },
    {
        id: 8,
        nombre: "ALICATE DE PRESION 10 MORDAZAS RECTA PRETUL",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/pinza-de-presion-10-mordaza-recta-pretul-491-1-1536x1536.jpg",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 20.6,
        precioMinimo: 18.2,
        categoria: "herramientas"
    },
    {
        id: 9,
        nombre: "ALICATE DE PUNTA 6\" 1400108140069",
        img: "https://promart.vteximg.com.br/arquivos/ids/9115518-700-700/86533.jpg?v=638882939528130000",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 7.8,
        precioMinimo: 7.5,
        categoria: "herramientas"
    },
    {
        id: 10,
        nombre: "ALICATE PLACABLES 6\" 1400108140392",
        img: "https://perusupply.com/757-medium_default/alicate-pelacables-6-truper.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 7.4,
        precioMinimo: 7.2,
        categoria: "herramientas"
    },
    {
        id: 11,
        nombre: "ALICATE UNIVERSAL 8\" 1400108140068",
        img: "https://dinfer.facel.pe/assets/uploads/d65d534274059a0c6165d931e041b87e.png",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 8.8,
        precioMinimo: 8.4,
        categoria: "herramientas"
    },
    {
        id: 12,
        nombre: "ANGULO BLANCO PLEGABLE 10\"",
        img: "https://www.ferropolis.pe/cdn/shop/products/D_NQ_NP_970505-MPE43740673370_102020-O_93b7c1f0-9c7e-4022-af26-b7f6613e0639.jpg?v=1642436052",
        unidadMedida: "UNIDADES",
        stock: 23,
        precioVenta: 11.7,
        precioMinimo: 9.8,
        categoria: "accesorios"
    },
    {
        id: 13,
        nombre: "ANGULO BLANCO PLEGABLE 12\"",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/plegablee3408.jpg",
        unidadMedida: "UNIDADES",
        stock: 22,
        precioVenta: 12.8,
        precioMinimo: 10.8,
        categoria: "accesorios"
    },
    {
        id: 14,
        nombre: "ANGULO BLANCO PLEGABLE 14\"",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/F_plegable-20323.jpg?68&time=1764243290",
        unidadMedida: "UNIDADES",
        stock: 20,
        precioVenta: 14.5,
        precioMinimo: 12.2,
        categoria: "accesorios"
    },
    {
        id: 15,
        nombre: "ANGULO ESQUINERO CONSTRUTEK 30 X 30 X 0.30 X 3.00",
        img: "https://tiendaenlinea.maxco.pe/wp-content/uploads/2021/03/0603-PERFIL-DRYWALL-ESQUINERO-scaled.jpg",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 6.9,
        precioMinimo: 6.4,
        categoria: "accesorios"
    },
    {
        id: 16,
        nombre: "ARCO SIERRA 12\" M/PLASTICO COD. 1400101140037",
        img: "https://perusupply.com/14-large_default/arco-de-sierra-de-solera-12-pretul.jpg",
        unidadMedida: "UNIDADES",
        stock: 14,
        precioVenta: 13.5,
        precioMinimo: 11.5,
        categoria: "herramientas"
    },
    {
        id: 17,
        nombre: "BATERIA 20V 2.0AH FBLl20011",
        img: "https://www.vultec.pe/wp-content/uploads/2023/04/1018886__2_6RPxj9l.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 70.5,
        precioMinimo: 62,
        categoria: "herramientas"
    },
    {
        id: 18,
        nombre: "BISAGRA BRONCE ANTIGUO 4X3X2.5 MM.",
        img: "https://promart.vteximg.com.br/arquivos/ids/7271136-700-700/140415.jpg?v=638240187901400000",
        unidadMedida: "UNIDADES",
        stock: 1,
        precioVenta: 8.6,
        precioMinimo: 7.3,
        categoria: "bisagras"
    },
    {
        id: 19,
        nombre: "BISAGRA CENTRAL CIERRE LENTO (PAR)",
        img: "https://carpintec.com.pe/cdn/shop/files/Bisagra_cierre_lento_central_Ducasse_1024x1024.jpg?v=1721756449",
        unidadMedida: "UNIDADES",
        stock: 262,
        precioVenta: 4.5,
        precioMinimo: 3.7,
        categoria: "bisagras"
    },
    {
        id: 20,
        nombre: "BISAGRA CENTRAL ECONOMICA SIN TORNILLO",
        img: "https://carpintec.com.pe/cdn/shop/files/Bisagra_cangrejo_central_Pegaso_1024x1024.jpg?v=1721752675",
        unidadMedida: "UNIDADES",
        stock: 1943,
        precioVenta: 2,
        precioMinimo: 1.8,
        categoria: "bisagras"
    },
    {
        id: 21,
        nombre: "BISAGRA CENTRAL FGV",
        img: "https://http2.mlstatic.com/D_NQ_NP_645071-MLU69938937901_062023-O.webp",
        unidadMedida: "UNIDADES",
        stock: 98,
        precioVenta: 4.2,
        precioMinimo: 3.4,
        categoria: "bisagras"
    },
    {
        id: 22,
        nombre: "BISAGRA CENTRAL GRANEL S/TORNILLO",
        img: "https://promart.vteximg.com.br/arquivos/ids/205678/19016.jpg?v=635930817861230000",
        unidadMedida: "UNIDADES",
        stock: 900,
        precioVenta: 1.3,
        precioMinimo: 1.3,
        categoria: "bisagras"
    },
    {
        id: 23,
        nombre: "BISAGRA DOBLE ANGULAR",
        img: "https://savec.pe/cdn/downloads/productos/P_1373_0.jpg",
        unidadMedida: "UNIDADES",
        stock: 52,
        precioVenta: 6.8,
        precioMinimo: 5.6,
        categoria: "bisagras"
    },
    {
        id: 24,
        nombre: "BISAGRA INTERIOR CIERRE LENTO (PAR)",
        img: "https://carpintec.com.pe/cdn/shop/files/Bisagra_cierre_lento_interior_Forma_1200x1197.jpg?v=1721757177",
        unidadMedida: "UNIDADES",
        stock: 109,
        precioVenta: 6,
        precioMinimo: 5.5,
        categoria: "bisagras"
    },
    {
        id: 25,
        nombre: "BISAGRA INTERIOR ECONOMICA SIN TORNILLO",
        img: "https://promart.vteximg.com.br/arquivos/ids/7779000/155355.jpg?v=638411831362000000",
        unidadMedida: "UNIDADES",
        stock: 1365,
        precioVenta: 2,
        precioMinimo: 1.8,
        categoria: "bisagras"
    },
    {
        id: 26,
        nombre: "BISAGRA INTERIOR GRANEL S/TORNILLO",
        img: "https://promart.vteximg.com.br/arquivos/ids/347966-380-380/72996.jpg?v=637040044831800000",
        unidadMedida: "UNIDADES",
        stock: 700,
        precioVenta: 1.3,
        precioMinimo: 1.3,
        categoria: "bisagras"
    },
    {
        id: 27,
        nombre: "BISAGRA LATERAL 180 GRADOS",
        img: "https://carpintec.com.pe/cdn/shop/files/Bisagra_cangrejo_lateral_180_grados_Forma_-2_1024x1024.jpg?v=1721748366",
        unidadMedida: "UNIDADES",
        stock: 19,
        precioVenta: 6,
        precioMinimo: 5.2,
        categoria: "bisagras"
    },
    {
        id: 28,
        nombre: "BISAGRA LATERAL CIERRE LENTO (PAR)",
        img: "https://carpintec.com.pe/cdn/shop/files/Bisagra_cierre_lento_lateral_Dmueble_1200x1200.jpg?v=1721755423",
        unidadMedida: "UNIDADES",
        stock: 225,
        precioVenta: 4.5,
        precioMinimo: 3.7,
        categoria: "bisagras"
    },
    {
        id: 29,
        nombre: "BISAGRA LATERAL ECONOMICA SIN TORNILLO",
        img: "https://carpintec.com.pe/cdn/shop/files/Bisagra_cangrejo_lateral_26_mm_700x700.jpg?v=1721750623",
        unidadMedida: "UNIDADES",
        stock: 1229,
        precioVenta: 2,
        precioMinimo: 1.8,
        categoria: "bisagras"
    },
    {
        id: 30,
        nombre: "BISAGRA LATERAL GRANEL S/TORNILLO",
        img: "https://media.falabella.com/sodimacPE/1049364_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 900,
        precioVenta: 1.3,
        precioMinimo: 1.3,
        categoria: "bisagras"
    },
    {
        id: 31,
        nombre: "BISAGRA OMEGA ZINCADA 3X3X1.9MM.",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/captura4505.JPG",
        unidadMedida: "UNIDADES",
        stock: 75,
        precioVenta: 5.2,
        precioMinimo: 4.3,
        categoria: "bisagras"
    },
    {
        id: 32,
        nombre: "BISAGRA PUSH-OPEN CENTRAL + SISTEMA",
        img: "https://arcosac.com/wp-content/uploads/2022/09/FERBIS002012-BISAGRA-LECCO-PUSH-OPEN-CENTRAL-110%C2%B035MM.jpg",
        unidadMedida: "UNIDADES",
        stock: 28,
        precioVenta: 5,
        precioMinimo: 4.2,
        categoria: "bisagras"
    },
    {
        id: 33,
        nombre: "BISAGRA PUSH-OPEN INTERIOR + SISTEMA",
        img: "https://promart.vteximg.com.br/arquivos/ids/6914338/150420.jpg?v=638175244013500000",
        unidadMedida: "UNIDADES",
        stock: 27,
        precioVenta: 5,
        precioMinimo: 4.2,
        categoria: "bisagras"
    },
    {
        id: 34,
        nombre: "BISAGRA PUSH-OPEN LATERAL + SISTEMA",
        img: "https://ducasseindustrial.com/wp-content/uploads/2021/01/3010110000_bisagra_semi_curva_35mm_02.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 5,
        precioMinimo: 4.2,
        categoria: "bisagras"
    },
    {
        id: 35,
        nombre: "BROCA PARA BISAGRA 35 MM 500.06.285 HALCON",
        img: "https://carpintec.com.pe/cdn/shop/files/Broca_forstner_para_madera_35mm_Halcon_1024x1024.jpg?v=1728161063",
        unidadMedida: "UNIDADES",
        stock: 8,
        precioVenta: 24.3,
        precioMinimo: 21.5,
        categoria: "herramientas"
    },
    {
        id: 36,
        nombre: "CABLE MELLIZO # 16 ROLLO X 100 MTR. (BLANCO)",
        img: "https://distribuidorajovilse.com/262-large_default/cable-mellizo-2x16-ca-16h-ulix-x-8und.jpg",
        unidadMedida: "UNIDADES",
        stock: 422,
        precioVenta: 0.5,
        precioMinimo: 0.4,
        categoria: "electricidad"
    },
    {
        id: 37,
        nombre: "CALAMINA ALUZINC AZ60 DELG. 0.80 X 3.60 X 0.14 MM",
        img: "https://prodac.pe/wp-content/uploads/2023/01/Calamina-aluzinc-prodac.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 26.6,
        precioMinimo: 25.4,
        categoria: "materiales"
    },
    {
        id: 38,
        nombre: "CALAMINA GALVANIZADA DELG. 0.80 M X 3.60 M 0.14 M",
        img: "https://martin.com.pe/291-large_default/calamina-galvanizada-080m-x-360m-014-mm.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 24.4,
        precioMinimo: 23.3,
        categoria: "materiales"
    },
    {
        id: 39,
        nombre: "CANALETA 10 X 10 (50)PVC C/PEG AZUL 2M",
        img: "https://www.provemadi.com/wp-content/uploads/2025/10/image-2025-10-22T122025.890-300x300.jpg",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 2.5,
        precioMinimo: 2.3,
        categoria: "electricidad"
    },
    {
        id: 40,
        nombre: "CANALETA 10 X 15 (30)PVC C/PEG AZUL 2M",
        img: "https://grupoferreteroayv.com/wp-content/uploads/2021/07/canaletas-pvc-para-cables-adhesivo.jpg",
        unidadMedida: "UNIDADES",
        stock: 30,
        precioVenta: 2.6,
        precioMinimo: 2.4,
        categoria: "electricidad"
    },
    {
        id: 41,
        nombre: "CANALETA 10 X 20 (30)PVC C/PEG AZUL 2M",
        img: "https://www.teknelperu.com/wp-content/uploads/2024/08/canaletas.jpg",
        unidadMedida: "UNIDADES",
        stock: 30,
        precioVenta: 2.8,
        precioMinimo: 2.5,
        categoria: "electricidad"
    },
    {
        id: 42,
        nombre: "CANALETA 14 X 24 (25)PVC C/PEG AZUL 2M",
        img: "https://canaletasperu.com/wp-content/uploads/2024/05/CANALETA-24X14.jpg",
        unidadMedida: "UNIDADES",
        stock: 25,
        precioVenta: 3.5,
        precioMinimo: 3.2,
        categoria: "electricidad"
    },
    {
        id: 43,
        nombre: "CANOPLA BRIDA 1\" CROMADO OVALADO",
        img: "https://toolstoremexico.com.mx/img/p/1/1/0/5/2/11052-large_default.jpg",
        unidadMedida: "UNIDADES",
        stock: 277,
        precioVenta: 0.8,
        precioMinimo: 0.6,
        categoria: "accesorios"
    },
    {
        id: 44,
        nombre: "CANOPLA BRIDA 1\" CROMADO REDONDO",
        img: "https://promart.vteximg.com.br/arquivos/ids/530431-380-380/23724.jpg?v=637357009582300000",
        unidadMedida: "UNIDADES",
        stock: 345,
        precioVenta: 1.1,
        precioMinimo: 0.9,
        categoria: "accesorios"
    },
    {
        id: 45,
        nombre: "CANTO BLANCO DELGADO DOBLE ANCHO 40X0.45MM",
        img: "https://carpintec.com.pe/cdn/shop/files/Tapacanto_blanco_delgado_ancho_40mm_700x700.jpg?v=1717535189",
        unidadMedida: "UNIDADES",
        stock: 134.5,
        precioVenta: 2.2,
        precioMinimo: 0.8,
        categoria: "canto"
    },
    {
        id: 46,
        nombre: "CANTO BLANCO DELGADO GK",
        img: "https://www.ferropolis.pe/cdn/shop/products/3000025404-canto-abs-blanco.jpg?v=1650659617&width=416",
        unidadMedida: "UNIDADES",
        stock: 12073.3,
        precioVenta: 0.5,
        precioMinimo: 0.16,
        categoria: "canto"
    },
    {
        id: 47,
        nombre: "CANTO BLANCO DELGADO GY",
        img: "https://www.ferropolis.pe/cdn/shop/products/3000025404-canto-abs-blanco.jpg?v=1650659617&width=416",
        unidadMedida: "METROS",
        stock: 5905.5,
        precioVenta: 0.55,
        precioMinimo: 0.19,
        categoria: "canto"
    },
    {
        id: 48,
        nombre: "CANTO BLANCO DELGADO PEGASO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Alba-270x270_c.jpg",
        unidadMedida: "METROS",
        stock: 8506.35,
        precioVenta: 0.6,
        precioMinimo: 0.2,
        categoria: "canto"
    },
    {
        id: 49,
        nombre: "CANTO BLANCO DELGADO VENEZIA",
        img: "https://sipfsa.pe/wp-content/uploads/2020/06/CANTO-REHAU-22-x-1-mm-300x300.jpg",
        unidadMedida: "METROS",
        stock: 16019.6,
        precioVenta: 0.65,
        precioMinimo: 0.25,
        categoria: "canto"
    },
    {
        id: 50,
        nombre: "CANTO BLANCO GRUESO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Blanco-2.jpg",
        unidadMedida: "METROS",
        stock: 916.97,
        precioVenta: 2.6,
        precioMinimo: 1.2,
        categoria: "canto"
    },
    {
        id: 51,
        nombre: "CANTO MADERADO CLASICO DELGADO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Caramelo.jpg",
        unidadMedida: "METROS",
        stock: 32711.5,
        precioVenta: 0.75,
        precioMinimo: 0.3,
        categoria: "canto"
    },
    {
        id: 52,
        nombre: "CANTO MADERADO DELGADO DOBLE ANCHO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Chiavenna.jpg",
        unidadMedida: "UNIDADS",
        stock: 761,
        precioVenta: 3.2,
        precioMinimo: 1.2,
        categoria: "canto"
    },
    {
        id: 53,
        nombre: "CANTO MADERADO GRUESO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Amaretto-270x270_c.jpg",
        unidadMedida: "METROS",
        stock: 46704.7,
        precioVenta: 2.7,
        precioMinimo: 2.2,
        categoria: "canto"
    },
    {
        id: 54,
        nombre: "CANTO MADERADO TONALIDADES FRIAS DELGADO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Niebla-1.jpg",
        unidadMedida: "METROS",
        stock: 35778.7,
        precioVenta: 0.8,
        precioMinimo: 0.35,
        categoria: "canto"
    },
    {
        id: 55,
        nombre: "CANTO MADERADO TONALIDADES OSCURO DELGADO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/RobleAmericano.jpg",
        unidadMedida: "METROS",
        stock: 244482.5,
        precioVenta: 0.8,
        precioMinimo: 0.35,
        categoria: "canto"
    },
    {
        id: 56,
        nombre: "CANTO UNICOLOR DELGADO DOBLE ANCHO 40X0.45MM",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Duna-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 178,
        precioVenta: 2.2,
        precioMinimo: 0.8,
        categoria: "canto"
    },
    {
        id: 57,
        nombre: "CANTO UNICOLORES DELGADO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Aluminio.jpg",
        unidadMedida: "METROS",
        stock: 24945.2,
        precioVenta: 0.75,
        precioMinimo: 0.3,
        categoria: "canto"
    },
        {
        id: 58,
        nombre: "CANTO UNICOLORES GRUESO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Almendra-270x270_c.jpg",
        unidadMedida: "METROS",
        stock: 47680.1,
        precioVenta: 2.5,
        precioMinimo: 2,
        categoria: "canto"
    },
    {
        id: 59,
        nombre: "CARGADOR PARA BATERIA 20V FCLl2001",
        img: "https://oechsle.vteximg.com.br/arquivos/ids/17039350/image-466e7b323e82466798b67a7dfdefed69.jpg?v=638385297473800000",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 38,
        precioMinimo: 33.5,
        categoria: "herramientas"
    },
    {
        id: 60,
        nombre: "CERRADURA P/CLOSET MOD 20 CROMADO 43561",
        img: "https://cdn.ardiles.pe/productos/ml/cerradura-p-closet-mod-20-cromado-43561-hermex-0100902200362-4-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 20,
        precioVenta: 15.5,
        precioMinimo: 14,
        categoria: "cerraduras"
    },
    {
        id: 61,
        nombre: "CERRADURA T/BOLA C/BQTON CROMADO P/DORM",
        img: "https://promart.vteximg.com.br/arquivos/ids/7923400-380-380/111318.jpg?v=638482764583630000",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 18.5,
        precioMinimo: 16.5,
        categoria: "cerraduras"
    },
    {
        id: 62,
        nombre: "CERRADURA T/BOLA C/BOTON DORADO P/DORM",
        img: "https://promart.vteximg.com.br/arquivos/ids/8623199-444-444/imageUrl_1.jpg?v=638762347209300000",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 21.5,
        precioMinimo: 18.5,
        categoria: "cerraduras"
    },
    {
        id: 63,
        nombre: "CHAPA CUADRADA LIVIANA JB138-22C (ESCRITORIO)",
        img: "https://carpintec.com.pe/cdn/shop/files/Chapa_para_escritorio_30mm_Armstrong_700x700.jpg?v=1710974326",
        unidadMedida: "UNIDADES",
        stock: 59,
        precioVenta: 2,
        precioMinimo: 1.8,
        categoria: "chapas"
    },
    {
        id: 64,
        nombre: "CHAPA DE UNA HOJA ALTA CALIDAD JB408",
        img: "https://carvalimport.com/wp-content/uploads/2025/07/chapa-una-hoja-.webp",
        unidadMedida: "UNIDADES",
        stock: 171,
        precioVenta: 5.1,
        precioMinimo: 4.5,
        categoria: "chapas"
    },
    {
        id: 65,
        nombre: "CHAPA MINI CUADRADA D16MM . JB101",
        img: "https://grupohammersac.com/wp-content/uploads/2021/07/6.jpg",
        unidadMedida: "UNIDADES",
        stock: 209,
        precioVenta: 1.2,
        precioMinimo: 1,
        categoria: "chapas"
    },
    {
        id: 66,
        nombre: "CHAPA SERRUCHO JB318 - PESADA",
        img: "https://grupohammersac.com/wp-content/uploads/2021/07/4.jpg",
        unidadMedida: "UNIDADES",
        stock: 242,
        precioVenta: 5.9,
        precioMinimo: 5.2,
        categoria: "chapas"
    },
    {
        id: 67,
        nombre: "CHAPA SERRUCHO JB328.- LIVIANA",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/X_cv-105289.jpg?186&time=1763417798",
        unidadMedida: "UNIDADES",
        stock: 220,
        precioVenta: 5.4,
        precioMinimo: 4.8,
        categoria: "chapas"
    },
    {
        id: 68,
        nombre: "CINTA AISL. TEMFLEX 155 C/NEG. 3/4 X 4.SM",
        img: "https://carpintec.com.pe/cdn/shop/files/Cinta_aislante_20mt_3M_1200x1200.jpg?v=1741905283",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 3,
        precioMinimo: 3,
        categoria: "cintas"
    },
    {
        id: 69,
        nombre: "CINTA AISL. TEMFLEX 155 C/NEGRO 3/4 X 18M",
        img: "https://ferrincorp.com.pe/wp-content/uploads/2023/08/CINTATemflex15518.png",
        unidadMedida: "UNIDADES",
        stock: 8,
        precioVenta: 6,
        precioMinimo: 5.5,
        categoria: "cintas"
    },
    {
        id: 70,
        nombre: "CINTA DE PAPEL",
        img: "https://akl.com.pe/430-large_default/cinta-de-papel-para-drywall-2-250-x-75-m.jpg",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 14.8,
        precioMinimo: 13,
        categoria: "cintas"
    },
    {
        id: 71,
        nombre: "CINTA DOBLE CONTACTO 19 MM X 5 M T20005",
        img: "https://promart.vteximg.com.br/arquivos/ids/6809109/image-49dcdebfcdb245ba8cd60755f24a2b57.jpg?v=638134847750600000",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 5.8,
        precioMinimo: 5.6,
        categoria: "cintas"
    },
    {
        id: 72,
        nombre: "CINTA DOBLE CONTACTO DE 19 MM X 1.5 M T20004",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/F_cdc-19152416.jpg?186&time=1763306278",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 4,
        precioMinimo: 3.7,
        categoria: "cintas"
    },
    {
        id: 73,
        nombre: "CINTA P/EMBALAJE 48 MM X 150 M TRANSP T20527",
        img: "https://marelisac.com/10887-large_default/cinta-de-embalaje-transparente-2-48mm-x-150m-pretul-20527.jpg",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 9.5,
        precioMinimo: 9,
        categoria: "cintas"
    },
    {
        id: 74,
        nombre: "CINTA TEFLON 1/2\" X 0.075MM X 10 MT 1260201126246",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCQ9kE4jX1qWXhE8ZZfHhbhMroMQPONCmQkg&s",
        unidadMedida: "UNIDADES",
        stock: 100,
        precioVenta: 1,
        precioMinimo: 0.9,
        categoria: "cintas"
    },
    {
        id: 75,
        nombre: "CINTA P/EMBALAJE 48 MM X 40 M TRANSP. T20525",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/F_ctr-40p8463.jpg?188&time=1764795382",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 3.8,
        precioMinimo: 3.6,
        categoria: "cintas"
    },
    {
        id: 76,
        nombre: "CLAVO P/DRYWALL 1\" STRUTEK",
        img: "https://arcosac.com/wp-content/uploads/2022/09/DRYFIJ002005-6-7-CLAVO-PARA-FULMINANTE.jpg",
        unidadMedida: "UNIDADES",
        stock: 23,
        precioVenta: 10.08,
        precioMinimo: 9.25,
        categoria: "clavos"
    },
    {
        id: 77,
        nombre: "CLAVOS 1\" C/C",
        img: "https://elcaribe.pe/1940-large_default/clavo-1-x-16-c-c.jpg",
        unidadMedida: "KILOGRAM",
        stock: 0,
        precioVenta: 7.91,
        precioMinimo: 7.25,
        categoria: "clavos"
    },
    {
        id: 78,
        nombre: "CLAVOS 1\" S/C",
        img: "https://www.totalmarket.com.mx/wp-content/uploads/2022/03/Sin-cabeza.jpg",
        unidadMedida: "KILOGRAM",
        stock: 21,
        precioVenta: 8.22,
        precioMinimo: 7.54,
        categoria: "clavos"
    },
    {
        id: 79,
        nombre: "CLAVOS 2 1/2\" C/C",
        img: "https://conselva.com/wp-content/uploads/2023/10/13614.jpg",
        unidadMedida: "KILOGRAM",
        stock: 19,
        precioVenta: 7.42,
        precioMinimo: 6.79,
        categoria: "clavos"
    },
    {
        id: 80,
        nombre: "CLAVOS 2\" C/C",
        img: "https://cfrouting.zoeysite.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down/https://s3.amazonaws.com/zcom-media/sites/a0i0h00000QJocmAAD/media/catalog/product/z/c/zcom-media-sites-a0i0h00000qjocmaad-media-import-abril_2-2123-clavos.jpg",
        unidadMedida: "KILOGRAM",
        stock: 19,
        precioVenta: 7.42,
        precioMinimo: 6.59,
        categoria: "clavos"
    },
    {
        id: 81,
        nombre: "CLAVOS 3/4 C/C",
        img: "https://promart.vteximg.com.br/arquivos/ids/440690/31531.jpg?v=637248122875600000",
        unidadMedida: "KILOGRAM",
        stock: 0,
        precioVenta: 8.08,
        precioMinimo: 7.4,
        categoria: "clavos"
    },
    {
        id: 82,
        nombre: "CLAVOS 3/4 S/C",
        img: "https://carpintec.com.pe/cdn/shop/files/Clavo_sin_cabeza_3_1024x1024.jpg?v=1744637432",
        unidadMedida: "KILOGRAM",
        stock: 19,
        precioVenta: 9.04,
        precioMinimo: 8.29,
        categoria: "clavos"
    },
    {
        id: 83,
        nombre: "COLA CLASICA TEKNO X KG",
        img: "https://elcaribe.pe/3007-large_default/cola-sintetica-tekno-clasica-1-kilo.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 11.3,
        precioMinimo: 10.9,
        categoria: "adhesivos"
    },
    {
        id: 84,
        nombre: "COLA CLASICA TEKNO X 4KG",
        img: "https://lujorluc.com/wp-content/uploads/2023/07/Cola-Clasica-TEKNO-4-kg.webp",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 42.8,
        precioMinimo: 41.4,
        categoria: "adhesivos"
    },
    {
        id: 85,
        nombre: "COLA EXTRA TEKNO X KG",
        img: "https://carpintec.com.pe/cdn/shop/files/Cola_sintetica_extra_Tekno_1024x1024.jpg?v=1742223884",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 14.5,
        precioMinimo: 14,
        categoria: "adhesivos"
    },
    {
        id: 86,
        nombre: "COLA EXTRA TEKNO X 4KG",
        img: "https://promart.vteximg.com.br/arquivos/ids/5383973-700-700/16263.jpg?v=637854594268930000",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 51.9,
        precioMinimo: 50.3,
        categoria: "adhesivos"
    },
    {
        id: 87,
        nombre: "COLA ULTRA TEKNO X 4KG",
        img: "https://promart.vteximg.com.br/arquivos/ids/8621675-1000-1000/16265.jpg?v=638762187797470000",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 61.3,
        precioMinimo: 59.4,
        categoria: "adhesivos"
    },
    {
        id: 88,
        nombre: "CORREDERAS MINI TELESCOPICAS 10\"",
        img: "https://promart.vteximg.com.br/arquivos/ids/500590/91310.jpg?v=637318453915800000",
        unidadMedida: "UNIDADES",
        stock: 150,
        precioVenta: 5,
        precioMinimo: 4,
        categoria: "correderas"
    },
    {
        id: 89,
        nombre: "CORREDERAS MINI TELESCOPICAS 12\"",
        img: "https://carpintec.com.pe/cdn/shop/files/Corredera_para_cajon_12_1200x1200.jpg?v=1747693805",
        unidadMedida: "UNIDADES",
        stock: 333,
        precioVenta: 5.8,
        precioMinimo: 4.8,
        categoria: "correderas"
    },
    {
        id: 90,
        nombre: "CORREDERAS MINI TELESCOPICAS 14\"",
        img: "https://media.falabella.com/sodimacPE/2223236_01/w=1500,h=1500,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 332,
        precioVenta: 6.5,
        precioMinimo: 5.5,
        categoria: "correderas"
    },
    {
        id: 91,
        nombre: "CORREDERAS MINI TELESCOPICAS 16\"",
        img: "https://martin.com.pe/95-large_default/corredera-telescopica-sist-soft-closing-lecco-16.jpg",
        unidadMedida: "UNIDADES",
        stock: 281,
        precioVenta: 7,
        precioMinimo: 6,
        categoria: "correderas"
    },
    {
        id: 92,
        nombre: "CORREDERAS MINI TELESCOPICAS 18\"",
        img: "https://media.falabella.com/sodimacPE/2223244_18/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 326,
        precioVenta: 7.5,
        precioMinimo: 6.5,
        categoria: "correderas"
    },
    {
        id: 93,
        nombre: "CORREDERAS MINI TELESCOPICAS 20\"",
        img: "https://martin.com.pe/104-large_default/corredera-telescopica-sistpush-open-lecco-20.jpg",
        unidadMedida: "UNIDADES",
        stock: 261,
        precioVenta: 9.5,
        precioMinimo: 7.8,
        categoria: "correderas"
    },
    {
        id: 94,
        nombre: "CORREDERAS PESADA 10\"",
        img: "https://carpintec.com.pe/cdn/shop/files/Corredera_push_open_10_700x700.jpg?v=1710973149",
        unidadMedida: "UNIDADES",
        stock: 179,
        precioVenta: 7,
        precioMinimo: 5.8,
        categoria: "correderas"
    },
    {
        id: 95,
        nombre: "CORREDERAS PESADA 12\"",
        img: "https://carpintec.com.pe/cdn/shop/files/Correderas_telescopica_12_700x700.jpg?v=1748035574",
        unidadMedida: "UNIDADES",
        stock: 269,
        precioVenta: 7.5,
        precioMinimo: 6.5,
        categoria: "correderas"
    },
    {
        id: 96,
        nombre: "CORREDERAS PESADA 14\"",
        img: "https://media.falabella.com/sodimacPE/120049_14/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 203,
        precioVenta: 8.3,
        precioMinimo: 7,
        categoria: "correderas"
    },
    {
        id: 97,
        nombre: "CORREDERAS PESADA 16\"",
        img: "https://media.falabella.com/sodimacPE/2131226_22/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 183,
        precioVenta: 9,
        precioMinimo: 7.8,
        categoria: "correderas"
    },
    {
        id: 98,
        nombre: "CORREDERAS PESADA 18\"",
        img: "https://media.falabella.com/sodimacPE/120065_13/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 276,
        precioVenta: 9.5,
        precioMinimo: 8,
        categoria: "correderas"
    },
    {
        id: 99,
        nombre: "CORREDERAS PESADA 20\"",
        img: "https://promart.vteximg.com.br/arquivos/ids/2952916-380-380/91315.jpg?v=637726744670170000",
        unidadMedida: "UNIDADES",
        stock: 196,
        precioVenta: 12.5,
        precioMinimo: 10.5,
        categoria: "correderas"
    },
    {
        id: 100,
        nombre: "CORREDERAS SIMPLES PROMO",
        img: "https://carpintec.com.pe/cdn/shop/files/Corredera_para_cajon_10_757x700.jpg?v=1747693954",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 1,
        precioMinimo: 1,
        categoria: "correderas"
    },
    {
        id: 101,
        nombre: "CORREDERAS TELESCOPICA PUSH OPEN 14\"",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/push-open-h3079.jpg",
        unidadMedida: "UNIDADES",
        stock: 18,
        precioVenta: 22.5,
        precioMinimo: 20,
        categoria: "correderas"
    },
    {
        id: 102,
        nombre: "CORREDERAS TELESCOPICA PUSH OPEN 16\"",
        img: "https://mundocima.com.ar/wp-content/uploads/2024/09/D_Q_NP_730287-MLA45712718697_042021-O.jpg",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 24.5,
        precioMinimo: 21.5,
        categoria: "correderas"
    },
    {
        id: 103,
        nombre: "CORREDERAS TELESCOPICA PUSH OPEN 18\"",
        immg: "https://carpintec.com.pe/cdn/shop/products/Corredera_Telescopica_Push_Open_18_700x700.jpg?v=1717535221",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 26.5,
        precioMinimo: 23.5,
        categoria: "correderas"
    },
    {
        id: 104,
        nombre: "CORREDERAS TELESCOPICA PUSH OPEN 20\"",
        img: "https://media.falabella.com/sodimacPE/2710420_12/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 32.5,
        precioMinimo: 28.5,
        categoria: "correderas"
    },
    {
        id: 105,
        nombre: "CORTADOR DE TUBO DE COBRE 1-1/8(30MM) T20960",
        img: "https://cdnx.jumpseller.com/aztools/image/43254248/resize/306/306?1720495497",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 22,
        precioMinimo: 21,
        categoria: "herramientas"
    },
    {
        id: 106,
        nombre: "CUCHILLA ROUTER RECTA 2 FILOS 1/4\" 11453",
        img: "https://promart.vteximg.com.br/arquivos/ids/5818229/1000209776.jpg?v=637877338062370000",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 17,
        precioMinimo: 14.5,
        categoria: "herramientas"
    },
    {
        id: 107,
        nombre: "CUTTER NAVAJA C/ESTRUCT. METALICA 6\" C/3 HOJAS",
        img: "https://http2.mlstatic.com/D_NQ_NP_726285-MPE95583957229_102025-O-cuchilla-cutter-6-c03-rptos-alma-metalica-ca.webp",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 7.5,
        precioMinimo: 6.5,
        categoria: "herramientas"
    },
    {
        id: 108,
        nombre: "CUTTER NAVAJA CON CUERPO DE PLASTICO 6",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpJQTmxg5SO0JyjDhJ0lUptsXGrWk5L5GYTg&s",
        unidadMedida: "UNIDADES",
        stock: 4,
        precioVenta: 3,
        precioMinimo: 2.8,
        categoria: "herramientas"
    },
    {
        id: 109,
        nombre: "D25 SISTEMA CORREDIZO",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/d258280.png",
        unidadMedida: "UNIDADES",
        stock: 4,
        precioVenta: 3,
        precioMinimo: 2.8,
        categoria: "herramientas"
    },
    {
        id: 110,
        nombre: "D52 SISTEMA CORREDIZO FW 2611",
        img: "https://ducasseindustrial.com/mx/wp-content/uploads/sites/21/2021/07/MX_10100106201_IMG_PROD1_BL.png",
        unidadMedida: "UNIDADES",
        stock: 59,
        precioVenta: 32.8,
        precioMinimo: 27.7,
        categoria: "herramientas"
    },
    {
        id: 111,
        nombre: "DESARMADOR REVERSIBLE M/ERGON 6 X 100MM C&A",
        img: "https://www.ferropolis.pe/cdn/shop/products/D_NQ_NP_962493-MPE41575158798_042020-O.jpg?v=1641390526",
        unidadMedida: "UNIDADES",
        stock: 9,
        precioVenta: 6.5,
        precioMinimo: 6,
        categoria: "herramientas"
    },
    {
        id: 112,
        nombre: "DESLIZADORES CON CLAVO BLANCO",
        img: "https://savec.pe/cdn/downloads/productos/P_375_0.jpg",
        unidadMedida: "UNIDADES",
        stock: 257,
        precioVenta: 0.1,
        precioMinimo: 0.1,
        categoria: "accesorios"
    },
    {
        id: 113,
        nombre: "DESLIZADORES CON CLAVO NEGRO",
        img: "https://savec.pe/cdn/downloads/productos/P_381_0.jpg",
        unidadMedida: "UNIDADES",
        stock: 1835,
        precioVenta: 0.1,
        precioMinimo: 0.1,
        categoria: "accesorios"
    },
    {
        id: 114,
        nombre: "DESLIZADORES TIPO U BLANCO",
        img: "https://carpintec.com.pe/cdn/shop/files/Soporte_deslizador_para_melamina_blanco_1024x1024.png?v=1746803042",
        unidadMedida: "UNIDADES",
        stock: 1040,
        precioVenta: 0.2,
        precioMinimo: 0.15,
        categoria: "accesorios"
    },
    {
        id: 115,
        nombre: "DESLIZADORES TIPO U NEGRO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4HeKS9gpK4pVnJZT6YVIr5s8M7ZUKaTjzsw&s",
        unidadMedida: "UNIDADES",
        stock: 834,
        precioVenta: 0.2,
        precioMinimo: 0.15,
        categoria: "accesorios"
    },
    {
        id: 116,
        nombre: "DISCO CORTE METAL 4 1/2\" 1.2MM (10) 22344",
        img: "https://cdn.ardiles.pe/productos/ml/disco-corte-metal-4-1-2-1-2mm-10-22344-pretul-0100102200566-9-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 1,
        precioVenta: 2.9,
        precioMinimo: 2.6,
        categoria: "herramientas"
    },
    {
        id: 117,
        nombre: "DISCO CORTE METAL 4 1/2\" MM (10) 22348",
        img: "https://www.honcolferreterias.com/wp-content/uploads/2021/10/22348.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 2.9,
        precioMinimo: 2.7,
        categoria: "herramientas"
    },
    {
        id: 118,
        nombre: "DISCO CORTE METAL 7\" 1.5MM (10) 22349",
        img: "https://cdn.ardiles.pe/productos/ml/disco-corte-metal-7-1-5mm-10-22349-pretul-0100102200567-9-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 5,
        precioMinimo: 4.5,
        categoria: "herramientas"
    },
    {
        id: 119,
        nombre: "DÚO DE DESARMADORES 1/4 X 4\" MANGO DE PVC",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/duo-1-4x4tp0705.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 9.5,
        precioMinimo: 9,
        categoria: "herramientas"
    },
    {
        id: 120,
        nombre: "DÚO DE DESARMADO RES 3/16 X 4\" MANGO DE PVC",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/DUO-3-16X4TP-1536x1536.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 8,
        precioMinimo: 7.5,
        categoria: "herramientas"
    },
    {
        id: 121,
        nombre: "ENCHUFE E/CH C/TAPA RF 909",
        img: "https://cdn.ardiles.pe/productos/xl/enchufe-e-ch-c-tapa-ref-909-home-light-1660101046085-2-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 45,
        precioVenta: 2,
        precioMinimo: 1.8,
        categoria: "electricidad"
    },
    {
        id: 122,
        nombre: "ESCOBILLA DE ACERO 4X14 (12)",
        img: "https://ferrehuanca.limafac.pe/web/image/product.template/12024/image_1024?unique=0f3f801",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 9,
        precioMinimo: 7.5,
        categoria: "herramientas"
    },
    {
        id: 123,
        nombre: "ESCUADRA 10' PARA CARPINTERO T26088",
        img: "https://promart.vteximg.com.br/arquivos/ids/5814781/image-ecf639ee65d94b6382f4e1e5b03ea47f.jpg?v=637877222198100000",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 14,
        precioMinimo: 12.5,
        categoria: "herramientas"
    },
    {
        id: 124,
        nombre: "ESCUADRA 12\" PARA CARPINTERO T26089",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/EC-12-1536x1536.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 15.5,
        precioMinimo: 13.7,
        categoria: "herramientas"
    },
    {
        id: 125,
        nombre: "ESCUADRA 6' PARA CARPINTERO T26086",
        img: "https://ferreteriacalzada.mx/wp-content/uploads/2023/02/H051642.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 12,
        precioMinimo: 10.5,
        categoria: "herramientas"
    },
    {
        id: 126,
        nombre: "ESCUADRA 8\" PARA CARPINTERO T26087",
        img: "https://perusupply.com/146-large_default/escuadra-para-carpintero-8-truper.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 13.3,
        precioMinimo: 11.7,
        categoria: "herramientas"
    },
    {
        id: 127,
        nombre: "ESCUADRA METALICA BLANCA 12X14X1.2MM",
        img: "https://www.ferropolis.pe/cdn/shop/products/13_137790_800x_654df77c-cd10-4ddd-90e4-ceb5c3f21729.webp?v=1674320808&width=1445",
        unidadMedida: "UNIDADES",
        stock: 25,
        precioVenta: 4.6,
        precioMinimo: 3.8,
        categoria: "herramientas"
    },
    {
        id: 128,
        nombre: "ESCUADRA METALICA BLANCA DE 10X12X1.2MM TC0922",
        img: "https://www.imperial.cl/ccstore/v1/images/?source=/file/v261145976157267979/products/13938-1.jpg&height=300&width=300",
        unidadMedida: "UNIDADES",
        stock: 57,
        precioVenta: 3.5,
        precioMinimo: 3,
        categoria: "herramientas"
    },
    {
        id: 129,
        nombre: "ESCUADRA METALICA BLANCA DE 4X5X1MM",
        img: "https://www.ferreteriaeldato.cl/wp-content/uploads/2022/11/AQCA640.jpg",
        unidadMedida: "UNIDADES",
        stock: 100,
        precioVenta: 1.3,
        precioMinimo: 1,
        categoria: "herramientas"
    },
    {
        id: 130,
        nombre: "ESCUADRA METALICA BLANCA DE 5X6X1.2 MM",
        img: "https://www.imperial.cl/ccstore/v1/images/?source=/file/v261145976157267979/products/13938-1.jpg&height=300&width=300",
        unidadMedida: "UNIDADES",
        stock: 20,
        precioVenta: 1.8,
        precioMinimo: 1.5,
        categoria: "herramientas"
    },
    {
        id: 131,
        nombre: "ESCUADRA METALICA BLANCA DE 8X10X1.2MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCb4vGXIC-MgJI9xA9XIFJxDlKrm33kxMrpw&s",
        unidadMedida: "UNIDADES",
        stock: 25,
        precioVenta: 3,
        precioMinimo: 2.5,
        categoria: "herramientas"
    },
    {
        id: 132,
        nombre: "ESCUADRA ZINCADA 30 X 100 X 100",
        img: "https://media.cdn.bauhaus/m/525421/12.jpg",
        unidadMedida: "UNIDADES",
        stock: 290,
        precioVenta: 2.4,
        precioMinimo: 2,
        categoria: "herramientas"
    },
    {
        id: 133,
        nombre: "ESCUADRA ZINCADA 30 X 20 X 20",
        img: "https://media.falabella.com/sodimacPE/485268_13/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 255,
        precioVenta: 0.6,
        precioMinimo: 0.5,
        categoria: "herramientas"
    },
    {
        id: 134,
        nombre: "ESCUADRA ZINCADA 30 X 30 X 30",
        img: "https://media.falabella.com/sodimacPE/1312278_01/w=240,h=240,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 179,
        precioVenta: 0.8,
        precioMinimo: 0.6,
        categoria: "herramientas"
    },
    {
        id: 135,
        nombre: "ESCUADRA ZINCADA 30 X 40 X 40",
        img: "https://media.falabella.com/sodimacPE/1312286_01/w=240,h=240,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 322,
        precioVenta: 1,
        precioMinimo: 0.7,
        categoria: "herramientas"
    },
    {
        id: 136,
        nombre: "ESCUADRA ZINCADA 30 X 50 X 50",
        img: "https://pablomontans.com.uy/wp-content/uploads/2024/10/2710720.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 1.3,
        precioMinimo: 1,
        categoria: "herramientas"
    },
    {
        id: 137,
        nombre: "ESCUADRA ZINCADA 40 X 45 X 45",
        img: "https://media.cdn.bauhaus/m/725320/13.jpg",
        unidadMedida: "UNIDADES",
        stock: 47,
        precioVenta: 1.9,
        precioMinimo: 1.6,
        categoria: "herramientas"
    },
    {
        id: 138,
        nombre: "ESCUADRA ZINCADA 40 X 60 X 60",
        img: "https://media.cdn.bauhaus/m/494860/12.jpg",
        unidadMedida: "UNIDADES",
        stock: 302,
        precioVenta: 2.2,
        precioMinimo: 1.8,
        categoria: "herramientas"
    },
    {
        id: 139,
        nombre: "ESMERIL ANGULAR 4 1/2\" 750W AG75028",
        img: "https://oechsle.vteximg.com.br/arquivos/ids/21192654/image.jpg?v=638836440739400000",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 110.5,
        precioMinimo: 98.5,
        categoria: "herramientas electricas"
    },
    {
        id: 140,
        nombre: "ESPATULA M/MADERA 2\" (12) (140149)",
        img: "https://plomosa.com.mx/cdn/shop/products/78284.jpg?v=1699058351",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 5.5,
        precioMinimo: 5,
        categoria: "herramientas"
    },
    {
        id: 141,
        nombre: "ESPATULA M/MADERA 3\" (12) (140150)",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU-mL0kkITUskjitlBf3Ys_uxmZK2V8qIq1g&s",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 6.5,
        precioMinimo: 5.5,
        categoria: "herramientas"
    },
    {
        id: 142,
        nombre: "ESPATULA M/MADERA 4\" (12) (140151)",
        img: "https://feconlider.com.pe/wp-content/uploads/2022/12/ESPATULA-4-M-MADERA-CA.png",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 6.5,
        precioMinimo: 5.5,
        categoria: "herramientas"
    },
    {
        id: 143,
        nombre: "ESPUMA DESENGRASANTE 18 OZ (532ML)",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy7By7LlE_utNkMxgKHPe5BTB2eaG4KPASig&s",
        unidadMedida: "UNIDADES",
        stock: 4,
        precioVenta: 32.8,
        precioMinimo: 32,
        categoria: "limpieza"
    },
    {
        id: 144,
        nombre: "ESTUCHE 10 CUCHILLAS SK2 PARA CUTTER T100099",
        img: "https://oechsle.vteximg.com.br/arquivos/ids/22498690-1000-1000/imageUrl_1.jpg?v=638959754027770000",
        unidadMedida: "UNIDADES",
        stock: 8,
        precioVenta: 7.5,
        precioMinimo: 6.8,
        categoria: "herramientas"
    },
    {
        id: 145,
        nombre: "ESTUCHE 5 PUNTAS CRUZ PH2 MURO YESO LARGO",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/PUDE-1205E1-600x600.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 13,
        precioMinimo: 11,
        categoria: "herramientas"
    },
    {
        id: 146,
        nombre: "EXTENSIÓN 12' FLEXIBLE PARA ATORNILLAR T26095",
        img: "https://oechsle.vteximg.com.br/arquivos/ids/19946054-1000-1000/imageUrl_1.jpg?v=638679796422370000",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 7.8,
        precioMinimo: 7,
        categoria: "herramientas"
    },
    {
        id: 147,
        nombre: "EXTENSION AMAR C/3 TOMAS C/FOCO D/NEON 10M",
        img: "https://promart.vteximg.com.br/arquivos/ids/6248655-1000-1000/image-b44c6b902c4f4c95b1c09cabbbf297fc.jpg?v=637951705546170000",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 18.5,
        precioMinimo: 16.5,
        categoria: "electricidad"
    },
    {
        id: 148,
        nombre: "EXTENSION AMAR C/3 TOMAS C/FOCO D/NEON 3M",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/X_cf-0462981140.png?186&time=1764071887",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 11.5,
        precioMinimo: 10,
        categoria: "electricidad"
    },
    {
        id: 149,
        nombre: "EXTENSION AMAR C/3 TOMAS C/FOCO D/NEON 5M",
        img: "https://promart.vteximg.com.br/arquivos/ids/6248653-1000-1000/image-a75b3b4c791048bcb7bea4496f7879d3.jpg?v=637951705491200000",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 12.5,
        precioMinimo: 11.5,
        categoria: "electricidad"
    },
    {
        id: 150,
        nombre: "EXTENSION AMARI C/3 TOMAS C/FOCO D/NEON 7.5M",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQAtKjj-TyKVBtk_66lu5MzHbktfvbqGWwog&s",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 16,
        precioMinimo: 14,
        categoria: "electricidad"
    },
    {
        id: 151,
        nombre: "EXTENSION CON 4 TOMAS GRIS 3M 18AWG",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReXqdvpb4D4UVDX-CTSASgo2auBAyNAMTqFw&s",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 10.5,
        precioMinimo: 9.5,
        categoria: "electricidad"
    },
    {
        id: 152,
        nombre: "EXTENSION CON 4 TOMAS GRIS 5M 18AWG",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/5m-4-tomas-gris8299.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 12,
        precioMinimo: 10.5,
        categoria: "electricidad"
    },
    {
        id: 153,
        nombre: "FOCO LED 3W/250 LUMEN 3000K CALIDO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4lU2acj_zELgYsdm41d4f-Be0VCMPMuXg0Q&s",
        unidadMedida: "UNIDADES",
        stock: 28,
        precioVenta: 5,
        precioMinimo: 4.1,
        categoria: "iluminacion"
    },
    {
        id: 154,
        nombre: "FOCO LED 5W/430 LUMEN 3000K CALIDO",
        img: "https://grupocasalima.com/wp-content/uploads/2022/10/venta-de-lampara-led-alta-potencia-18w-865-1800lm-220-240v-eco-casa-lima.jpg",
        unidadMedida: "UNIDADES",
        stock: 29,
        precioVenta: 6.3,
        precioMinimo: 5.2,
        categoria: "iluminacion"
    },
    {
        id: 155,
        nombre: "FOCO LED 5W/430 LUMEN 6500K BLANCO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR7g7Do8X9bvDCSWUbY3WvB45oeKZUbDhKzg&s",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 6.3,
        precioMinimo: 5.2,
        categoria: "iluminacion"
    },
    {
        id: 156,
        nombre: "FOCO LED ESPIRAL 12W/850 LUMEN BLANCO",
        img: "https://http2.mlstatic.com/D_Q_NP_713413-MLU75491852107_032024-O.webp",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 11.9,
        precioMinimo: 9.8,
        categoria: "iluminacion"
    },
    {
        id: 157,
        nombre: "FOCO LED ESPIRAL 7W/500 LUMEN BLANCO",
        img: "https://ferrefama.com/cdn/shop/products/137061.jpg?v=1746742506",
        unidadMedida: "UNIDADES",
        stock: 18,
        precioVenta: 7.7,
        precioMinimo: 6.3,
        categoria: "iluminacion"
    },
    {
        id: 158,
        nombre: "FOCO LED ESPIRAL 9W/650 LUMEN BLANCO",
        img: "https://www.ledsbesolar.com/wp-content/uploads/2021/08/11-SLXL-24-CW.jpg",
        unidadMedida: "UNIDADES",
        stock: 18,
        precioVenta: 8.8,
        precioMinimo: 7.2,
        categoria: "iluminacion"
    },
    {
        id: 159,
        nombre: "FOCO LED P/DICROICO 3W/210 LUMEN CALIDO",
        img: "https://resources-sami3.s3.us-west-1.amazonaws.com/imagenes-generales-1/00000C49/es-PE/images/banners/DIC3WPINBL_1.jpg",
        unidadMedida: "UNIDADES",
        stock: 20,
        precioVenta: 5.9,
        precioMinimo: 4.8,
        categoria: "iluminacion"
    },
    {
        id: 160,
        nombre: "FOCO LED PANEL CUADRADO 12W/720 LUMEN BLANCO",
        img: "https://ilumina.pe/cdn/shop/files/PANEL-LED-CUADRADO-3.jpg?v=1717090895&width=1214",
        unidadMedida: "UNIDADES",
        stock: 17,
        precioVenta: 17.5,
        precioMinimo: 14.8,
        categoria: "iluminacion"
    },
    {
        id: 161,
        nombre: "FOCO LED PANEL CUADRADO 6W/320 LUMEN BLANCO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ70TLoC1dflElwnHnLQ-0VGewRYpN6daZv4Q&s",
        unidadMedida: "UNIDADES",
        stock: 13,
        precioVenta: 13.2,
        precioMinimo: 11.2,
        categoria: "iluminacion"
    },
    {
        id: 162,
        nombre: "FOCO LED PANEL REDONDO 12W/720 LUMEN BLANCO",
        img: "https://luminika.com.pe/cdn/shop/products/100000417.png?v=1669327549",
        unidadMedida: "UNIDADES",
        stock: 35,
        precioVenta: 16.8,
        precioMinimo: 14.2,
        categoria: "iluminacion"
    },
    {
        id: 163,
        nombre: "FOCO LED PANEL REDONDO 6W/320 LUMEN BLANCO",
        img: "https://media.falabella.com/sodimacPE/355662X_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 23,
        precioVenta: 12.4,
        precioMinimo: 10.5,
        categoria: "iluminacion"
    },
    {
        id: 164,
        nombre: "GANCHO PARA TRUPAN DIAMETRO 6MM. LONGITUD 100",
        img: "https://distribuidorajovilse.com/2064-large_default/ganchos-trupan-zincado-10cm-xbolsa.jpg",
        unidadMedida: "UNIDADES",
        stock: 117,
        precioVenta: 1.6,
        precioMinimo: 1.3,
        categoria: "ferreteria"
    },
    {
        id: 165,
        nombre: "GANCHO PARA TRUPAN DIAMETRO 6MM. LONGITUD 150",
        img: "https://promart.vteximg.com.br/arquivos/ids/7899888/156519.jpg?v=638464817845200000",
        unidadMedida: "UNIDADES",
        stock: 126,
        precioVenta: 1.7,
        precioMinimo: 1.4,
        categoria: "ferreteria"
    },
    {
        id: 166,
        nombre: "GANCHO PARA TRUPAN DIAMETRO 6MM. LONGITUD 200",
        img: "https://dimacocl.vtexassets.com/arquivos/ids/159381/GANCHO-TRUPAN-CROMADO-15CM-RANURADO-LIOI.jpg?v=638790360287670000",
        unidadMedida: "UNIDADES",
        stock: 138,
        precioVenta: 1.9,
        precioMinimo: 1.5,
        categoria: "ferreteria"
    },
    {
        id: 167,
        nombre: "GANCHO PARA TRUPAN DIAMETRO 6MM. LONGITUD 250",
        img: "https://promart.vteximg.com.br/arquivos/ids/7899887-700-700/156515_11.jpg?v=638464817811200000",
        unidadMedida: "UNIDADES",
        stock: 69,
        precioVenta: 2,
        precioMinimo: 1.6,
        categoria: "ferreteria"
    },
    {
        id: 168,
        nombre: "GANCHO PARA TRUPAN DIAMETRO 6MM. LONGITUD 300",
        img: "https://tuferreteria.pe/wp-content/uploads/2024/09/GAN.jpg",
        unidadMedida: "UNIDADES",
        stock: 100,
        precioVenta: 2,
        precioMinimo: 1.8,
        categoria: "ferreteria"
    },
    {
        id: 169,
        nombre: "GANCHO PARA TRUPAN DIAMETRO 6MM. LONGITUD 50",
        img: "https://www.circuit.com.uy/images/thumbs/0009078_ganchos-blisteros-para-panel-ranurado-20-cm-c103-1_415.jpeg",
        unidadMedida: "UNIDADES",
        stock: 124,
        precioVenta: 1.4,
        precioMinimo: 1.2,
        categoria: "ferreteria"
    },
    {
        id: 170,
        nombre: "GANCHO RECTO 4\" C/PORTAETIQU P/ PERF Y RANU",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/M_ga-26602.jpg?186&time=1763814793",
        unidadMedida: "UNIDADES",
        stock: 30,
        precioVenta: 4.6,
        precioMinimo: 4,
        categoria: "ferreteria"
    },
    {
        id: 171,
        nombre: "GANCHO RECTO 6\" C/PORTAETIQU P/ PERF Y RANU",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/ga-61367.jpg",
        unidadMedida: "UNIDADES",
        stock: 30,
        precioVenta: 5.2,
        precioMinimo: 4.6,
        categoria: "ferreteria"
    },
    {
        id: 172,
        nombre: "GANCHO RECTO CON ETIQUETA T50156",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/GA-8-1536x1536.jpg",
        unidadMedida: "UNIDADES",
        stock: 30,
        precioVenta: 6.5,
        precioMinimo: 5.7,
        categoria: "ferreteria"
    },
    {
        id: 173,
        nombre: "GARRUCHA 1/2\" 25040AL PVC CROMADO NARANJA",
        img: "https://ruedasygarruchas.pe/wp-content/uploads/2024/04/AnyConv.com__31a.webp",
        unidadMedida: "UNIDADES",
        stock: 101,
        precioVenta: 2.5,
        precioMinimo: 2,
        categoria: "ferreteria"
    },
    {
        id: 174,
        nombre: "GARRUCHA 1 1/2\" 25040GR GRIS S/FRENO",
        img: "https://ruedasygarruchas.pe/wp-content/uploads/2024/04/AnyConv.com__39.webp",
        unidadMedida: "UNIDADES",
        stock: 120,
        precioVenta: 2.5,
        precioMinimo: 2,
        categoria: "ferreteria"
    },
    {
        id: 175,
        nombre: "GARRUCHA 1 1/2\" NEGRO",
        img: "https://ruedasygarruchas.pe/wp-content/uploads/2024/04/AnyConv.com__33a.webp",
        unidadMedida: "UNIDADES",
        stock: 248,
        precioVenta: 1.8,
        precioMinimo: 1.5,
        categoria: "ferreteria"
    },
    {
        id: 176,
        nombre: "GARRUCHA 2\" 25050AL PVC CROMADO NARANJA",
        img: "https://www.boyaca.com/wp-content/themes/boyaca/vista/imagenes/graf_zoom/96143.jpg",
        unidadMedida: "UNIDADES",
        stock: 68,
        precioVenta: 2.5,
        precioMinimo: 2,
        categoria: "ferreteria"
    },
    {
        id: 177,
        nombre: "GARRUCHA 2\" 25050GR GRIS S/FRENO",
        img: "https://promart.vteximg.com.br/arquivos/ids/6707111-444-444/24254.jpg?v=638102770891100000",
        unidadMedida: "UNIDADES",
        stock: 72,
        precioVenta: 2.5,
        precioMinimo: 2,
        categoria: "ferreteria"
    },
        {
        id: 178,
        nombre: "GARRUCHA 3\"",
        img: "https://promart.vteximg.com.br/arquivos/ids/203423/24233.jpg?v=635927289238570000",
        unidadMedida: "UNIDADES",
        stock: 1,
        precioVenta: 5.1,
        precioMinimo: 4.2,
        categoria: "ferreteria"
    },
    {
        id: 179,
        nombre: "GARRUCHA PLASTICA S/FRENO",
        img: "https://www.emperu.com.pe/wp-content/uploads/2022/08/BLANCA-SIN-FRENO.jpg",
        unidadMedida: "UNIDADES",
        stock: 1,
        precioVenta: 6.6,
        precioMinimo: 5.4,
        categoria: "ferreteria"
    },
    {
        id: 180,
        nombre: "GUANTES LATEX RECUB LATEX GRIS 1400107140500",
        img: "https://cdn.ardiles.pe/productos/xl/guante-nylon-c-recub-poliuretano-c-gris-c-a-1400107140502-2-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 30,
        precioVenta: 4.5,
        precioMinimo: 4,
        categoria: "seguridad"
    },
    {
        id: 181,
        nombre: "INTERRUPTOR COLGANTE 1660104046231",
        img: "https://cdn.ardiles.pe/productos/ml/interruptor-colgante-home-light-1660104046231-2-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 1.6,
        precioMinimo: 1.5,
        categoria: "electricidad"
    },
    {
        id: 182,
        nombre: "INTERRUPTOR DOBLE P/EMP 1660104046187",
        img: "https://cdn.ardiles.pe/productos/ml/interruptor-doble-p-emp-home-light-1660104046187-2-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 2.6,
        precioMinimo: 2.4,
        categoria: "electricidad"
    },
    {
        id: 183,
        nombre: "INTERRUPTOR REDONDO LED CON CABLE",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDt08tc6INd7K28HgLIAzRnJFQzE9c55PumQ&s",
        unidadMedida: "UNIDADES",
        stock: 752,
        precioVenta: 2.1,
        precioMinimo: 1.7,
        categoria: "electricidad"
    },
    {
        id: 184,
        nombre: "INTERRUPTOR SIMPLE P/EMP 1660104046183",
        img: "https://cdn.ardiles.pe/productos/ml/interruptor-simple-p-emp-home-light-1660104046183-2-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 2.1,
        precioMinimo: 2,
        categoria: "electricidad"
    },
    {
        id: 185,
        nombre: "INTERRUPTOR SIMPLE P/SOB 1660104046201",
        img: "https://cdn.ardiles.pe/productos/ml/tomacorriente-simple-p-sob-home-light-1660104046199-2-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 9,
        precioVenta: 1.8,
        precioMinimo: 1.6,
        categoria: "electricidad"
    },
    {
        id: 186,
        nombre: "INTERRUPTOR TRIPLE P/EMP CLASSIC 1660104046379",
        img: "https://www.ferropolis.pe/cdn/shop/products/60030.jpg?v=1645646524",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 3.3,
        precioMinimo: 3.1,
        categoria: "electricidad"
    },
    {
        id: 187,
        nombre: "JALADOR ANIMADO GM-110",
        img: "https://vialuf.com/wp-content/uploads/2024/07/jalador-tipo-h-de-acero.jpg",
        unidadMedida: "UNIDADES",
        stock: 33,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 188,
        nombre: "JALADOR ANIMADO GM-112",
        img: "https://cgminversiones.com/wp-content/uploads/2022/01/JALADOR-CORBATA.png",
        unidadMedida: "UNIDADES",
        stock: 33,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 189,
        nombre: "JALADOR ANIMADO GM-113",
        img: "https://www.voga.pe/cdn/shop/files/109311_7601b19b-292a-4124-8246-a6212ff684f3.jpg?v=1712616343&width=533",
        unidadMedida: "UNIDADES",
        stock: 26,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 190,
        nombre: "JALADOR ANIMADO GM-120",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT_BwZJn71P-XwTdxGhSiz4mX9bYlACN7qyw&s",
        unidadMedida: "UNIDADES",
        stock: 29,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 191,
        nombre: "JALADOR ANIMADO GM-124",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTwA05NBJK_CnVOWXBqxxuapAWudT6ZpWCJg&s",
        unidadMedida: "UNIDADES",
        stock: 21,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 192,
        nombre: "JALADOR ANIMADO GM-24",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL0D5YYJHyJbk2EEMaRfGWjuNpqL8X-I5haA&s",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 193,
        nombre: "JALADOR ANIMADO GM-72",
        img: "https://www.voga.pe/cdn/shop/products/NARA.jpg?v=1673631647",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 194,
        nombre: "JALADOR ANIMADO GM-73",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_CIMsIO9KumjySBR0VY2XzZ0KZE28ACr2GQ&s",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 195,
        nombre: "JALADOR ANIMADO GM-74",
        img: "https://cgminversiones.com/wp-content/uploads/2022/01/JALADOR-ASA-REDONDO-DORADO-128MM.png",
        unidadMedida: "UNIDADES",
        stock: 33,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 196,
        nombre: "JALADOR ANIMADO GM-75",
        img: "https://cgminversiones.com/wp-content/uploads/2022/01/JALADOR-EN-U-CROMADO-96-MM-24220-FER.TI_.002249.jpg",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 197,
        nombre: "JALADOR ANIMADO GM-76",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLSN2d6YuEc85tnrlJ6uUhvXHddP9S9BFC2Q&s",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 198,
        nombre: "JALADOR ANIMADO GM-77",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHyHx1f6s2ivMCDEU44gw0kw5OWA_VwUY2Hw&s",
        unidadMedida: "UNIDADES",
        stock: 26,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 199,
        nombre: "JALADOR ANIMADO GM-A861",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7HhYOT3ouRtq0zEIyZqPA2JcaJfGe4rk77Q&s",
        unidadMedida: "UNIDADES",
        stock: 33,
        precioVenta: 3.7,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 200,
        nombre: "JALADOR DE CRISTAL 30 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0Iuvl5YSxmpNS6uITIXtrPUpmOrh4nLNX8A&s",
        unidadMedida: "UNIDADES",
        stock: 41,
        precioVenta: 3.1,
        precioMinimo: 2.5,
        categoria: "herrajes"
    },
    {
        id: 201,
        nombre: "JALADOR DE CRISTAL 40 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiVdK-tM3JYb_-zZ8rvRgKju0DtdszaPs5JQ&s",
        unidadMedida: "UNIDADES",
        stock: 40,
        precioVenta: 3.8,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 202,
        nombre: "JALADOR OVALADO ARCO 9.6",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6xIBb5jxrjcEV1nZ4ll77LYrnd3iTgXeuxg&s",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 2.8,
        precioMinimo: 2.3,
        categoria: "herrajes"
    },
    {
        id: 203,
        nombre: "JALADORES PROMOCION",
        img: "https://carpintec.com.pe/cdn/shop/collections/Jalador_de_puerta_894x894.jpg?v=1734811004",
        unidadMedida: "UNIDADES",
        stock: 23,
        precioVenta: 1,
        precioMinimo: 0.5,
        categoria: "herrajes"
    },
    {
        id: 204,
        nombre: "JGO 12 SIERRAS COPA,2 GUÍAS Y LLAVE ALLEN T26037",
        img: "https://savec.pe/cdn/downloads/productos/P_65_0.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 44.2,
        precioMinimo: 40,
        categoria: "herramientas"
    },
    {
        id: 205,
        nombre: "JGO 16 HOJA P/CAL SEG/CALAD 16705 ZANCO",
        img: "https://cdn.ardiles.pe/productos/xl/jgo-16-hoja-p-cal-seg-calad-16705-zanco-t-truper-0101002110807-6-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 30.5,
        precioMinimo: 27.5,
        categoria: "herramientas"
    },
    {
        id: 206,
        nombre: "JGO 3 AVELLANADORES HSS T102383",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLL2exR5EzhWVTVbQo1SeExprr7RYDiv2krg&s",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 47.5,
        precioMinimo: 45.5,
        categoria: "herramientas"
    },
    {
        id: 207,
        nombre: "JGO 3 BROCAS AVELLANADORAS T102378",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmtXjI1wZPQuMr9TKTjgdjudF8LrW0jrbYHA&s",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 53.2,
        precioMinimo: 51.4,
        categoria: "herramientas"
    },
    {
        id: 208,
        nombre: "JGO 3 MINI CEPILLOS DE ALAMBRE 28 PINCELES T10652",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/JCEA-3-1536x1536.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 17.3,
        precioMinimo: 16.7,
        categoria: "herramientas"
    },
    {
        id: 209,
        nombre: "JGO 4 BROCAS PARA VIDRIO Y MAYÓLICA T101798",
        img: "https://promart.vteximg.com.br/arquivos/ids/6856884/image-fafc32a3196a43d49e6862ea99621563.jpg?v=638145778601530000",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 34.8,
        precioMinimo: 33.7,
        categoria: "herramientas"
    },
    {
        id: 210,
        nombre: "JGO 5 PTAS POZIDRIV COMBINADAS LARGO 1\" T17798",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/PUDE-2001E1-600x600.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 6,
        precioMinimo: 5.2,
        categoria: "herramientas"
    },
    {
        id: 211,
        nombre: "JGO 7 BROCAS ACERO AL CARB 1MANDRIL T29100",
        img: "https://www.aibitech.com/97692-medium_default/juegos-de-7-brocasierras-acero-al-carbono-y-1-mandril-pretul-29100.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 27,
        precioMinimo: 24,
        categoria: "herramientas"
    },
    {
        id: 212,
        nombre: "JGO 7 PUNTAS DE CRUZ COMBINADAS LARGO 2\" T100504",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUwRpT8k4kKoycStPSseEofMEl8pmWVaAH8Q&s",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 10.5,
        precioMinimo: 9.2,
        categoria: "herramientas"
    },
    {
        id: 213,
        nombre: "JGO ALICATES X 3PZAS (CORTE, PUNTA, UNIVERSAL)",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSqYrPDtKy083aau8ILrY7HryObUKcvZvIsQ&s",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 58,
        precioMinimo: 54.5,
        categoria: "herramientas"
    },
    {
        id: 214,
        nombre: "JGO ALLEN X 7 PZS LARGAS C/BOLA 1/8-3/8 15551",
        img: "https://cahema.pe/46155-large_default/juego-de-llaves-allen-hexagonales-con-punta-bola-7pzas-15551-truper.webp",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 21.5,
        precioMinimo: 18,
        categoria: "herramientas"
    },
    {
        id: 215,
        nombre: "JGO ALLEN X 8 PZAS 1/16\"-1/4\" T/LLAVERO",
        img: "https://promart.vteximg.com.br/arquivos/ids/566835/17632.jpg?v=637393478245400000",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 6.5,
        precioMinimo: 5.6,
        categoria: "herramientas"
    },
    {
        id: 216,
        nombre: "JGO BROCAS CONCRETO 6PZ EST/PLASTICO 11295",
        img: "https://cahema.pe/43373-large_default/juego-brocas-concreto-6pz-estucheplastico-11295-truper.webp",
        unidadMedida: "UNIDADES",
        stock: 13,
        precioVenta: 21.5,
        precioMinimo: 18.5,
        categoria: "herramientas"
    },
    {
        id: 217,
        nombre: "JGO BROCAS HSS METAL Y CONCRETO 11PZ 11335",
        img: "https://cahema.pe/43358-large_default/juego-brocas-hss-metal-y-concreto-11pz-11335-truper.webp",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 40,
        precioMinimo: 38,
        categoria: "herramientas"
    },
    {
        id: 218,
        nombre: "JGO BROCAS HSS METAL/MAD/CONCRETO 9PZ 11339",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8pLX18uhcvPY13m6KtEgshJM-n8hjEcORrQ&s",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 32.5,
        precioMinimo: 28.5,
        categoria: "herramientas"
    },
    {
        id: 219,
        nombre: "JGO BROCAS MADERA 6PZ 11337",
        img: "https://cdn.ardiles.pe/productos/xl/jgo-brocas-madera-6pz-11337-truper-0100203110927-3-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 13.5,
        precioMinimo: 11.5,
        categoria: "herramientas"
    },
    {
        id: 220,
        nombre: "JGO BROCAS METAL HSS 10PZ ES/PLASTICO 11399",
        img: "https://cdn.ardiles.pe/productos/ml/jgo-brocas-metal-hss-10pz-es-plastico-11399-truper-0100201200514-6-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 37,
        precioMinimo: 35,
        categoria: "herramientas"
    },
    {
        id: 221,
        nombre: "JGO BROCAS P/VIDRIOS Y AZULEJOS (4 PZAS) T101841",
        img: "https://media.falabella.com/falabellaPE/123510818_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 48.8,
        precioMinimo: 47.3,
        categoria: "herramientas"
    },
    {
        id: 222,
        nombre: "JGO DADOS MAGNET 1/4\"X5 PZS B-39154",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/PUNCA-14XE1-600x600.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 30.5,
        precioMinimo: 28.5,
        categoria: "herramientas"
    },
    {
        id: 223,
        nombre: "JGO MECHA DE PALETA (6PZ) 11395 TRUPER",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRwiHmJxJ_0n_AXGC375Wr0wqvJEG-fl2YUg&s",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 30,
        precioMinimo: 26.5,
        categoria: "herramientas"
    },
    {
        id: 224,
        nombre: "JGO TORX X 7 PZS LARGAS T10-T40 15553 TRUPER",
        img: "https://promart.vteximg.com.br/arquivos/ids/5351914-700-700/1000209933_1.jpg?v=637852922750000000",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 15.5,
        precioMinimo: 14,
        categoria: "herramientas"
    },
    {
        id: 225,
        nombre: "JGO. DE RIEL Y GUÍA D-52 TUBULAR 3 MT",
        img: "https://decorinox.pe/wp-content/uploads/2022/02/Riel-D52-Ducasse.png",
        unidadMedida: "UNIDADES",
        stock: 21,
        precioVenta: 37.5,
        precioMinimo: 30.5,
        categoria: "herramientas"
    },
    {
        id: 226,
        nombre: "JUEGO CON 5 EXTRACTORES DE PERNOS ROTOS T14512",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/EXT-5E1-1536x1536.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 16.8,
        precioMinimo: 14.8,
        categoria: "herramientas"
    },
    {
        id: 227,
        nombre: "JUEGO DE 3 FORMONES M/PVC",
        img: "https://media.falabella.com/falabellaPE/117665061_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 27.5,
        precioMinimo: 24.5,
        categoria: "herramientas"
    },
    {
        id: 228,
        nombre: "JUEGO DE 4 DESARMADORES MANGO COMFORT GRIP",
        img: "https://www.agrobesser.com/5344-large_default/juego-desarmadores-4-pza-3-16-1-4-mango-comfort-grip-jd-4bp-20218-pretul.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 21,
        precioMinimo: 20,
        categoria: "herramientas"
    },
    {
        id: 229,
        nombre: "JUEGO DE 5 PUNTAS DE CRUZ Y PLANAS LARGO 1\"",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8eFrNCt4rg1WrAgbpBdzM4BVBm7kgoFdB0w&s",
        unidadMedida: "UNIDADES",
        stock: 4,
        precioVenta: 6,
        precioMinimo: 5.2,
        categoria: "herramientas"
    },
    {
        id: 230,
        nombre: "JUEGO DE 6 DESARMADORES DE IMPACTO",
        img: "https://cahema.pe/94281-large_default/juego-de-desarmadores-6-piezas-kamasa-km947.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 27,
        precioMinimo: 21.5,
        categoria: "herramientas"
    },
    {
        id: 231,
        nombre: "JUEGO DE 6 DESARMADORES MANGO DE PVC T20214",
        img: "https://ferrincorp.com.pe/wp-content/uploads/2024/05/JD-6TPE1.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 30,
        precioMinimo: 29,
        categoria: "herramientas"
    },
    {
        id: 232,
        nombre: "JUEGO DE 6 FRESAS PARA RUTEADORA T11359",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-KZbncPYLpMtq1-RL0A7YJq_zgPcy0Dy99A&s",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 149.2,
        precioMinimo: 142.7,
        categoria: "herramientas"
    },
    {
        id: 233,
        nombre: "JUEGO DE 6 HERRAMIENTAS CASERAS T22972",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/jgo-cas6x9840.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 58,
        precioMinimo: 56,
        categoria: "herramientas"
    },
    {
        id: 234,
        nombre: "JUEGO DE 6 LLAVES MIXTAS MM T22017",
        img: "https://cahema.pe/87124-large_default/juego-de-llaves-mixtas-6-piezas-pretul-22017.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 39.5,
        precioMinimo: 38,
        categoria: "herramientas"
    },
    {
        id: 235,
        nombre: "JUEGO DE 7 DESARMADORES DE IMPACTO T21378",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/J-DIMP-7E1-1536x1536.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 36,
        precioMinimo: 35,
        categoria: "herramientas"
    },
    {
        id: 236,
        nombre: "JUEGO DE 9 LLAVES MIXTAS MM T21995",
        img: "https://cahema.pe/59150-large_default/juego-de-9-llaves-mixtas-milimetricas-21995-pretul.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 58,
        precioMinimo: 56,
        categoria: "herramientas"
    },
    {
        id: 237,
        nombre: "JUEGO RATCHET 1/2\" + EXTENSION + 10 DADOS MM",
        img: "https://cdn.ardiles.pe/productos/xl/juego-ratchet-1-2-extension-10-dados-mm-c-a-1400105140503-4-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 58,
        precioMinimo: 54.5,
        categoria: "herramientas"
    },
        {
        id: 238,
        nombre: "LIJA FIERRO 100 KL371 2104",
        img: "https://http2.mlstatic.com/D_Q_NP_2X_896958-MPE49954061627_052022-T-lija-para-fierro-grano-50-2101-klingspor-negro.webp",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 2.8,
        precioMinimo: 2.3,
        categoria: "abrasivos"
    },
    {
        id: 239,
        nombre: "LIJA FIERRO 120 KL371 2105",
        img: "https://media.falabella.com/sodimacPE/63061_01/w=1500,h=1500,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 2.6,
        precioMinimo: 2.2,
        categoria: "abrasivos"
    },
    {
        id: 240,
        nombre: "LIJA FIERRO 150 KL371 2106",
        img: "https://carpintec.com.pe/cdn/shop/files/Lija_para_fierro_150_700x700.jpg?v=1740859322",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 2.7,
        precioMinimo: 2.3,
        categoria: "abrasivos"
    },
    {
        id: 241,
        nombre: "LIJA FIERRO 180 KL371 2197",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpo7MOyzzBWpB3JtIJD9hvvf5BKOegYCWnRQ&s",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 3.5,
        precioMinimo: 3.5,
        categoria: "abrasivos"
    },
    {
        id: 242,
        nombre: "LIJA FIERRO 220 KL371 2108",
        img: "https://i0.wp.com/grupocasalima.com/wp-content/uploads/2022/08/venta-de-lija-220-casa-lima.jpg?fit=900%2C900&ssl=1",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 2.8,
        precioMinimo: 2.3,
        categoria: "abrasivos"
    },
    {
        id: 243,
        nombre: "LIJA FIERRO 40 KL371 2100",
        img: "https://elcaribe.pe/2595-large_default/lija-fierro-40-asa-3m.jpg",
        unidadMedida: "UNIDADES",
        stock: 49,
        precioVenta: 3.3,
        precioMinimo: 2.8,
        categoria: "abrasivos"
    },
    {
        id: 244,
        nombre: "LIJA FIERRO 50 KL371 2101",
        img: "https://promart.vteximg.com.br/arquivos/ids/748637-380-380/15134.jpg?v=637490049040500000",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 3.5,
        precioMinimo: 3,
        categoria: "abrasivos"
    },
    {
        id: 245,
        nombre: "LIJA FIERRO 60 KL371 2102",
        img: "https://promart.vteximg.com.br/arquivos/ids/201718-1000-1000/15145.jpg?v=635927254104030000",
        unidadMedida: "UNIDADES",
        stock: 43,
        precioVenta: 2.8,
        precioMinimo: 2.4,
        categoria: "abrasivos"
    },
    {
        id: 246,
        nombre: "LIJA FIERRO 80 KL371 2103",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3WWMY0Ee6F38BMvsEIBufiHlU9eymKlCIRA&s",
        unidadMedida: "UNIDADES",
        stock: 48,
        precioVenta: 2.7,
        precioMinimo: 2.3,
        categoria: "abrasivos"
    },
    {
        id: 247,
        nombre: "LIJA MADERA 100 PL31B 2048",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGfUiNTDLXr1V6Ut_-Td1xZ2kFsI7keadryg&s",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 1.9,
        precioMinimo: 1.6,
        categoria: "abrasivos"
    },
    {
        id: 248,
        nombre: "LIJA MADERA 120 PL31B 2049",
        img: "https://mercury.vtexassets.com/arquivos/ids/11693745/15155.jpg?v=638101561492570000",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 1.8,
        precioMinimo: 1.5,
        categoria: "abrasivos"
    },
    {
        id: 249,
        nombre: "LIJA MADERA 150 PL31B 2050",
        img: "https://mercury.vtexassets.com/arquivos/ids/10711907/15156.jpg?v=638054188869470000",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 1.8,
        precioMinimo: 1.5,
        categoria: "abrasivos"
    },
    {
        id: 250,
        nombre: "LIJA MADERA 180 PL31B 2051",
        unidadMedida: "UNIDADES",
        stock: 48,
        precioVenta: 1.8,
        precioMinimo: 1.5,
        categoria: "abrasivos"
    },
    {
        id: 251,
        nombre: "LIJA MADERA 220 PL31B 2052",
        img: "https://http2.mlstatic.com/D_NQ_NP_896958-MPE49954061627_052022-O-lija-para-fierro-grano-220-2108-klingspor-negro.webp",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 1.7,
        precioMinimo: 1.5,
        categoria: "abrasivos"
    },
    {
        id: 252,
        nombre: "LIJA MADERA 40 PL31B 2059",
        img: "https://ferreman.pe/wp-content/uploads/2023/06/paquete-de-lija-40.png",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 3.6,
        precioMinimo: 3.6,
        categoria: "abrasivos"
    },
    {
        id: 253,
        nombre: "LIJA MADERA 50 PL31B 2060",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/LIMA-50E1-600x600.jpg",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 2.3,
        precioMinimo: 2,
        categoria: "abrasivos"
    },
    {
        id: 254,
        nombre: "LIJA MADERA 60 PL31B 2061",
        img: "https://mundotool.com/cdn/shop/files/fd867856-bca8-4e06-9cba-b472e38a7a10.jpg?v=1723472385&width=720",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 2.1,
        precioMinimo: 1.8,
        categoria: "abrasivos"
    },
    {
        id: 255,
        nombre: "LIJA MADERA 80 PL31B 2062",
        img: "https://clickhouse.pe/cdn/shop/products/abralit-madera_7ce3334f-b409-439c-998a-8cfeb85f7e16_grande.png?v=1658960750",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 2,
        precioMinimo: 1.7,
        categoria: "abrasivos"
    },
    {
        id: 256,
        nombre: "LIMPIA CONTACTOS 7 ONZ (273ML) 1610102161005",
        img: "https://dojiw2m9tvv09.cloudfront.net/76107/product/ard-161005-34594.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 29,
        precioMinimo: 28,
        categoria: "electricidad"
    },
    {
        id: 257,
        nombre: "LISTON DE MADERA 1X1.5X8",
        img: "https://promart.vteximg.com.br/arquivos/ids/8550237/86951.jpg?v=638727525309200000",
        unidadMedida: "UNIDADES",
        stock: 60,
        precioVenta: 5.5,
        precioMinimo: 5.2,
        categoria: "maderas"
    },
    {
        id: 258,
        nombre: "LISTON DE MADERA 1X2X8",
        img: "https://media.falabella.com/sodimacPE/1390686_21/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 160,
        precioVenta: 6.5,
        precioMinimo: 6.2,
        categoria: "maderas"
    },
    {
        id: 259,
        nombre: "LISTONES D30-2A13 50 MM",
        img: "https://www.ferropolis.pe/cdn/shop/files/media.webp?v=1727983746",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 32.5,
        precioMinimo: 30.5,
        categoria: "maderas"
    },
    {
        id: 260,
        nombre: "LISTONES WP4032 50 MM",
        img: "https://static.wixstatic.com/media/1108d5_d20b6dfda5a842d0857ea6b53ae63915~mv2.png/v1/fill/w_480,h_480,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1108d5_d20b6dfda5a842d0857ea6b53ae63915~mv2.png",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 32.5,
        precioMinimo: 30.5,
        categoria: "maderas"
    },
    {
        id: 261,
        nombre: "LISTONES WPDT10 50 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2XDIJ_etH85d0Nm3y0epFIIv8sjv0lM0KHw&s",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 32.5,
        precioMinimo: 30.5,
        categoria: "maderas"
    },
    {
        id: 262,
        nombre: "LISTONES WPQ9631-03 50 MM",
        img: "https://cdnx.jumpseller.com/ace-comaderas/image/54990021/61097.jpg?1728662452",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 32.5,
        precioMinimo: 30.5,
        categoria: "maderas"
    },
    {
        id: 263,
        nombre: "LLAVE FRANCESA 12\" 1400108140148",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlNI4mxvUuMz6hReMBkn9Qi9e3_DmK3R799Q&s",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 15.5,
        precioMinimo: 14.5,
        categoria: "herramientas"
    },
    {
        id: 264,
        nombre: "LLAVE FRANCESA 6\" 1400108140330",
        img: "https://www.ferropolis.pe/cdn/shop/products/images_f57e707a-822b-452e-8c84-bbe3d03c3d74.png?v=1677013096&width=416",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 8.5,
        precioMinimo: 8,
        categoria: "herramientas"
    },
    {
        id: 265,
        nombre: "LUZ LED BASE BLANCA FL-019014W (DICROICO)",
        img: "https://promart.vteximg.com.br/arquivos/ids/6890842-700-700/130465.jpg?v=638158162009430000",
        unidadMedida: "UNIDADES",
        stock: 276,
        precioVenta: 3.3,
        precioMinimo: 2.8,
        categoria: "iluminacion"
    },
    {
        id: 266,
        nombre: "LUZ LED BASE CAUDA (DICROICO)",
        img: "https://ferreman.pe/wp-content/uploads/2023/06/foco-dicroico-led-7w-gu53-3000k-blister-38796.jpg ",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 3.3,
        precioMinimo: 2.8,
        categoria: "iluminacion"
    },
    {
        id: 267,
        nombre: "MARTILLO O/HULE C/NEGRO 16 OZ",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJT5lXxz5pvR0LfVKP8CEG9ZA4rchAFwgfrQ&s",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 12.5,
        precioMinimo: 10,
        categoria: "herramientas"
    },
    {
        id: 268,
        nombre: "MARTILLO UÑA CURVA 16 OZ 16752",
        img: "https://oechsle.vteximg.com.br/arquivos/ids/8627480-1000-1000/imageUrl_2.jpg?v=637877273346430000",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 24.5,
        precioMinimo: 20.5,
        categoria: "herramientas"
    },
    {
        id: 269,
        nombre: "MARTILLO UÑA CURVA 20 OZ 16753",
        img: "https://cfrouting.zoeysite.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down/https://s3.amazonaws.com/zcom-media/sites/a0i0h00000QJocmAAD/media/catalog/product/a/r/arquivos-ids-157242-51-271.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 28.5,
        precioMinimo: 23.5,
        categoria: "herramientas"
    },
    {
        id: 270,
        nombre: "MARTILLO UÑA M/MADERA 16 ONZ 1400103140089",
        img: "https://i0.wp.com/grupocasalima.com/wp-content/uploads/2022/12/martillo-una-16.webp?fit=900%2C900&ssl=1",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 14.5,
        precioMinimo: 15,
        categoria: "herramientas"
    },
    {
        id: 271,
        nombre: "MDF PINTADO BLANCO 2,5 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQehkoagBHy8gKX1qYHxSabOiTggmucITpPog&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 54.7,
        precioMinimo: 52.2,
        categoria: "maderas"
    },
    {
        id: 272,
        nombre: "MDF PINTADO BLANCO 2,7 MM STARWOOD",
        img: "https://grupojocema.com/wp-content/uploads/2025/06/HDF1.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 66,
        precioMinimo: 62.5,
        categoria: "maderas"
    },
    {
        id: 273,
        nombre: "MDF PINTADO BLANCO 2,8 MM",
        img: "https://promart.vteximg.com.br/arquivos/ids/459637-1000-1000/120660.jpg?v=637269253331470000",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 58,
        precioMinimo: 55,
        categoria: "maderas"
    },
    {
        id: 274,
        nombre: "MDF PINTADO BLANCO 2,8 MM 185 X 244",
        img: "https://media.falabella.com/sodimacPE/3543072_01/w=800,h=800,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 38,
        precioVenta: 58,
        precioMinimo: 55,
        categoria: "maderas"
    },
    {
        id: 275,
        nombre: "MDF PINTADO CEDRO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRiTRuQlK5Vc7_YD4NgOyg9w1uNaKugj5YAQ&s",
        unidadMedida: "PLANCHA",
        stock: 72,
        precioVenta: 60,
        precioMinimo: 58.5,
        categoria: "maderas"
    },
    {
        id: 276,
        nombre: "MDF PINTADO CEREZO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Ety8EkPHv8RIIhSjEqWgvdDdyQbSNaJvag&s",
        unidadMedida: "PLANCHA",
        stock: 95,
        precioVenta: 60,
        precioMinimo: 58.5,
        categoria: "maderas"
    },
    {
        id: 277,
        nombre: "MDF PINTADO WENGUE",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxLM7BLKm3dpXoBJ0Pw_vbSJsvHGfBaJgBXQ&s",
        unidadMedida: "PLANCHA",
        stock: 111,
        precioVenta: 60,
        precioMinimo: 58.5,
        categoria: "maderas"
    },
    {
        id: 278,
        nombre: "MDP CRUDO 12 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2WIErqfj8aBgZ9gq33sJuxLRBe0D0eKmQbw&s",
        unidadMedida: "PLANCHA",
        stock: 39,
        precioVenta: 135,
        precioMinimo: 128,
        categoria: "maderas"
    },
    {
        id: 279,
        nombre: "MDP CRUDO 15 MM",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/cerezo-natural-01-1-675x1024-1-270x270_c.jpg",
        unidadMedida: "PLANCHA",
        stock: 174.5,
        precioVenta: 137.5,
        precioMinimo: 131.5,
        categoria: "maderas"
    },
    {
        id: 280,
        nombre: "MDP CRUDO 18 MM 207 X 244",
        img: "https://media.falabella.com/sodimacPE/28657_01/public",
        unidadMedida: "PLANCHA",
        stock: 5,
        precioVenta: 170.3,
        precioMinimo: 163.1,
        categoria: "maderas"
    },
    {
        id: 281,
        nombre: "MDP CRUDO 18 MM 244 X 213",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Tablero-Crudo-MDP.jpg",
        unidadMedida: "PLANCHA",
        stock: 35,
        precioVenta: 171,
        precioMinimo: 165,
        categoria: "maderas"
    },
    {
        id: 282,
        nombre: "MDP CRUDO 6 MM",
        img: "https://www.cutplasticsheeting.co.uk/app/uploads/2022/05/6mm-stack.png",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 71.4,
        precioMinimo: 69.6,
        categoria: "maderas"
    },
    {
        id: 283,
        nombre: "MELAMINA 6 MM",
        img: "https://http2.mlstatic.com/D_728188-MLM85606007577_062025-C.jpg",
        unidadMedida: "PLANCHA",
        stock: 2,
        precioVenta: 80,
        precioMinimo: 80,
        categoria: "maderas"
    },
    {
        id: 284,
        nombre: "MELAMINA ALBA LINEAL T. HISPANOS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ7kT-Eg3V2tC2ldHgVOfxo59PnH0gb-Euzg&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 270.5,
        precioMinimo: 259.6,
        categoria: "maderas"
    },
    {
        id: 285,
        nombre: "MELAMINA ALMENDRA VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb12n8EZSkInvVCCinJQSo4a8naPvk2sGQKA&s",
        unidadMedida: "PLANCHA",
        stock: 31.5,
        precioVenta: 246.5,
        precioMinimo: 241.5,
        categoria: "maderas"
    },
    {
        id: 286,
        nombre: "MELAMINA ALUMINIO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCwWQyV2q4iQQj_Ku_zCJb54p8-_QMlJ4q2g&s",
        unidadMedida: "PLANCHA",
        stock: 1,
        precioVenta: 246.5,
        precioMinimo: 241.5,
        categoria: "maderas"
    },
    {
        id: 287,
        nombre: "MELAMINA AMAZONAS VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKJMr2WEvIVZqKY1XbA-ruWRSauXDTXjizCg&s",
        unidadMedida: "PLANCHA",
        stock: 14.5,
        precioVenta: 259,
        precioMinimo: 252,
        categoria: "maderas"
    },
    {
        id: 288,
        nombre: "MELAMINA ARDEN PG BISON",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw1Sus1jIe--8pfja2jAaUtQYzc6edUu9R2Q&s",
        unidadMedida: "PLANCHA",
        stock: 0.5,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "maderas"
    },
    {
        id: 289,
        nombre: "MELAMINA ARENA DURATEX",
        img: "https://media.falabella.com/sodimacPE/4192672_01/w=1500,h=1500,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 2.15,
        precioVenta: 244,
        precioMinimo: 240,
        categoria: "maderas"
    },
    {
        id: 290,
        nombre: "MELAMINA ARIZONA DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKqsnJQs-INThXRS0uaWowem6gCxcctEygQA&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 246.5,
        precioMinimo: 241.5,
        categoria: "maderas"
    },
    {
        id: 291,
        nombre: "MELAMINA ARTICO 18 MM NOVOPAN",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdynaJ6OUHf1ho4A3rVD_MQwM6anV8sFzoYw&s",
        unidadMedida: "PLANCHA",
        stock: 1,
        precioVenta: 286.3,
        precioMinimo: 278.8,
        categoria: "maderas"
    },
    {
        id: 292,
        nombre: "MELAMINA ASERRADO NORDICO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPqdVBNryJc8dfxjuFV2f1aCbAarbDMI3mYg&s",
        unidadMedida: "PLANCHA",
        stock: 19.5,
        precioVenta: 266,
        precioMinimo: 260.5,
        categoria: "maderas"
    },
    {
        id: 293,
        nombre: "MELAMINA AWOURA VESTO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/awoura-01-1-700x700-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 20,
        precioVenta: 266,
        precioMinimo: 260.5,
        categoria: "maderas"
    },
    {
        id: 294,
        nombre: "MELAMINA AZUL MARINO 18 MM DURATEX",
        img: "https://arauco.com/peru/wp-content/uploads/sites/22/2023/08/Tuareg.jpeg",
        unidadMedida: "PLANCHA",
        stock: 0.5,
        precioVenta: 240,
        precioMinimo: 235.5,
        categoria: "maderas"
    },
    {
        id: 295,
        nombre: "MELAMINA AZUL LAGO VESTO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/azul-01-1-700x700-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 26,
        precioVenta: 246.5,
        precioMinimo: 241.5,
        categoria: "maderas"
    },
    {
        id: 296,
        nombre: "MELAMINA BLACK CHERRY PG BISON",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-ANN9q3hWOp4d2wzKmKHL23pCjZsTKizslw&s",
        unidadMedida: "PLANCHA",
        stock: 15.5,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "maderas"
    },
    {
        id: 297,
        nombre: "MELAMINA BLANCO 15 MM DURATEX 210 X 244",
        img: "https://media.falabella.com/sodimacMX/636320/public",
        unidadMedida: "PLANCHA",
        stock: 2,
        precioVenta: 150,
        precioMinimo: 145,
        categoria: "maderas"
    },
        {
        id: 298,
        nombre: "MELAMINA BLANCO 15 MM DURATEX 214 X 244",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCc9BCNwCS9P1HT8Dig8pE9MtAwvb5ZYx9RQ&s",
        unidadMedida: "PLANCHA",
        stock: 40,
        precioVenta: 160.5,
        precioMinimo: 154,
        categoria: "maderas"
    },
    {
        id: 299,
        nombre: "MELAMINA BLANCO 15 MM FAPLAC",
        img: "https://dilegno.com.ar/imagenes/productos/PFAAGBL15001-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 124.5,
        precioVenta: 156,
        precioMinimo: 150,
        categoria: "maderas"
    },
    {
        id: 300,
        nombre: "MELAMINA BLANCO 15 MM FIMAPLAST",
        img: "https://media.falabella.com/sodimacPE/1747495_02/w=800,h=800,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 147.9,
        precioMinimo: 141.6,
        categoria: "maderas"
    },
    {
        id: 301,
        nombre: "MELAMINA BLANCO 15 MM KRONOSPAN",
        img: "https://grupojocema.com/wp-content/uploads/2025/06/MELAMINE-BLANCO.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 157,
        precioMinimo: 151.5,
        categoria: "maderas"
    },
    {
        id: 302,
        nombre: "MELAMINA BLANCO 15 MM MASISA",
        img: "https://arcosac.com/wp-content/uploads/2022/10/TABMDF002010-MDF-MASISA-18MM-BLANCO-1-CARA-1.83X2.50-1.png",
        unidadMedida: "PLANCHA",
        stock: 1315,
        precioVenta: 175,
        precioMinimo: 167.6,
        categoria: "maderas"
    },
    {
        id: 303,
        nombre: "MELAMINA BLANCO 15 MM NOVOPAN",
        img: "https://media.falabella.com/sodimacPE/8826277_01/w=800,h=800,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 1935,
        precioVenta: 174.2,
        precioMinimo: 168.2,
        categoria: "maderas"
    },
    {
        id: 304,
        nombre: "MELAMINA BLANCO 15 MM PG BISON",
        img: "https://media.falabella.com/sodimacPE/1053884_01/w=800,h=800,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 631,
        precioVenta: 155,
        precioMinimo: 149,
        categoria: "maderas"
    },
    {
        id: 305,
        nombre: "MELAMINA BLANCO 15 MM T. ANDINOS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBUkeizNLe38yq7LCaKnWD_oUfZ9_Zeb90Mw&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 155,
        precioMinimo: 149,
        categoria: "maderas"
    },
    {
        id: 306,
        nombre: "MELAMINA BLANCO 15 MM T. HISPANO",
        img: "https://massa.mx/cdn/shop/products/MDF12B.jpg?v=1664837085",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 147,
        precioMinimo: 140.9,
        categoria: "maderas"
    },
    {
        id: 307,
        nombre: "MELAMINA BLANCO 18 MM DURATEX 214 X 244",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbwFQzBkaskK6avGm-Zl5tNGyi18qQxPv4UA&s",
        unidadMedida: "PLANCHA",
        stock: 1.5,
        precioVenta: 190.5,
        precioMinimo: 181.5,
        categoria: "maderas"
    },
    {
        id: 308,
        nombre: "MELAMINA BLANCO 18 MM DURATEX 20 X 244",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPzUzba7gM8UMOCUdrvNGccjxzuq2IFvO4LA&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 185,
        precioMinimo: 176,
        categoria: "maderas"
    },
    {
        id: 309,
        nombre: "MELAMINA BLANCO 18 MM FAPLAC",
        img: "https://oestemaderas.com/wp-content/uploads/2024/05/faplac-1.webp",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 174.5,
        precioMinimo: 170.5,
        categoria: "maderas"
    },
    {
        id: 310,
        nombre: "MELAMINA BLANCO 18 MM KRONOSPAN",
        img: "https://promart.vteximg.com.br/arquivos/ids/3446477-380-380/140357.jpg?v=637753469950130000",
        unidadMedida: "PLANCHA",
        stock: 96,
        precioVenta: 186.5,
        precioMinimo: 180.5,
        categoria: "maderas"
    },
    {
        id: 311,
        nombre: "MELAMINA BLANCO 18 MM MASISA",
        img: "https://arcosac.com/wp-content/uploads/2022/10/TABMDF002010-MDF-MASISA-18MM-BLANCO-1-CARA-1.83X2.50-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 204,
        precioMinimo: 197.6,
        categoria: "maderas"
    },
    {
        id: 312,
        nombre: "MELAMINA BLANCO 18 MM PG BISON",
        img: "https://ventremaderas.com/wp-content/uploads/2024/07/100326.jpg",
        unidadMedida: "PLANCHA",
        stock: 43.5,
        precioVenta: 175,
        precioMinimo: 170,
        categoria: "maderas"
    },
    {
        id: 313,
        nombre: "MELAMINA BLANCO RH 18 MM PG BISON",
        img: "https://promart.vteximg.com.br/arquivos/ids/8026528-380-380/118364.jpg?v=638549497136130000",
        unidadMedida: "PLANCHA",
        stock: 3.35,
        precioVenta: 260.5,
        precioMinimo: 255,
        categoria: "maderas"
    },
    {
        id: 314,
        nombre: "MELAMINA BOSCO 18 MM MASISA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDvtlB8A8iRNKg7p4XA2MkKzyaLf8QCfZKyg&s",
        unidadMedida: "PLANCHA",
        stock: 21.5,
        precioVenta: 268.9,
        precioMinimo: 263.3,
        categoria: "maderas"
    },
    {
        id: 315,
        nombre: "MELAMINA BRISE DURATEX",
        img: "https://compensadosamizade.cdn.magazord.com.br/img/2024/08/produto/5166/2157.jpeg?ims=290x290",
        unidadMedida: "PLANCHA",
        stock: 15,
        precioVenta: 238.5,
        precioMinimo: 234,
        categoria: "maderas"
    },
    {
        id: 316,
        nombre: "MELAMINA BRIXTON DURATEX",
        img: "https://provemadera.com.ec/wp-content/uploads/2021/01/Brixton-Provemadera-Melamina-Web.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 245,
        precioMinimo: 240,
        categoria: "maderas"
    },
    {
        id: 317,
        nombre: "MELAMINA CAPUCCINO DURATEX",
        IMG: "https://metalesymaderas.com/wp-content/uploads/2024/04/Capuccino-Duratex.jpg",
        unidadMedida: "PLANCHA",
        stock: 16,
        precioVenta: 245,
        precioMinimo: 240,
        categoria: "maderas"
    },
    {
        id: 318,
        nombre: "MELAMINA CARAMEL VESTO",
        IMG: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoCoF2FXQ-vgIZviGHqMOznMAB2HwbqE9Hbg&s",
        unidadMedida: "PLANCHA",
        stock: 14,
        precioVenta: 265,
        precioMinimo: 260,
        categoria: "maderas"
    },
    {
        id: 319,
        nombre: "MELAMINA CARAMELO FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5Pcu1o_m7AJzHvzu6UiA4ZGldKSaSqIFJNg&s",
        unidadMedida: "PLANCHA",
        stock: 22.5,
        precioVenta: 230,
        precioMinimo: 225,
        categoria: "maderas"
    },
    {
        id: 320,
        nombre: "MELAMINA CARBONO DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSasRCYfxf6x-ARgvy7VUgtF6Vj1YrbOu4kfg&s",
        unidadMedida: "PLANCHA",
        stock: 20,
        precioVenta: 225,
        precioMinimo: 220,
        categoria: "maderas"
    },
    {
        id: 321,
        nombre: "MELAMINA CASTAÑO LINEAL T. HISPANOS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1lBumE-LtYO47_jzcw8eKFgP6yBH6YfhVpQ&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 266.1,
        precioMinimo: 255.6,
        categoria: "maderas"
    },
    {
        id: 322,
        nombre: "MELAMINA CAVA 18 MM MASISA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYVxTFesrtDmtuWxPUXFDZhtETWpsUWmBeLQ&s",
        unidadMedida: "PLANCHA",
        stock: 4.5,
        precioVenta: 274,
        precioMinimo: 268.5,
        categoria: "maderas"
    },
    {
        id: 323,
        nombre: "MELAMINA CEDRO DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf_eUrrsLGGm0vzt8g_tywMu_5n8uVbb2YqA&s",
        unidadMedida: "PLANCHA",
        stock: 17,
        precioVenta: 240,
        precioMinimo: 235,
        categoria: "maderas"
    },
    {
        id: 324,
        nombre: "MELAMINA CEDRO FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM2ety5nv5FxpSc_2dB46fqfBAI1wd_uaprA&s",
        unidadMedida: "PLANCHA",
        stock: 18,
        precioVenta: 230,
        precioMinimo: 225,
        categoria: "maderas"
    },
    {
        id: 325,
        nombre: "MELAMINA CEDRO MASISA",
        img: "https://amazonik.com.pe/wp-content/uploads/2024/10/COLORES-AMAZONIK-WEB_0018_CEDRO.jpg",
        unidadMedida: "PLANCHA",
        stock: 59.5,
        precioVenta: 250,
        precioMinimo: 245,
        categoria: "maderas"
    },
    {
        id: 326,
        nombre: "MELAMINA CEDRO VESTO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/cedro-natural-1-01-1-677x1024-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 32.5,
        precioVenta: 247.5,
        precioMinimo: 242.5,
        categoria: "maderas"
    },
    {
        id: 327,
        nombre: "MELAMINA CENDRA ESCANDINAVO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJKVD9qqsgzCwdE0lL0SgDPfaSFQYapMiW_g&s",
        unidadMedida: "PLANCHA",
        stock: 27.5,
        precioVenta: 265.5,
        precioMinimo: 260.5,
        categoria: "maderas"
    },
    {
        id: 328,
        nombre: "MELAMINA CENIZA NUEVO NOVOPAN",
        img: "https://trimafor.pe/wp-content/uploads/2020/03/Ceniza1.jpg",
        unidadMedida: "PLANCHA",
        stock: 0.5,
        precioVenta: 286.3,
        precioMinimo: 278.8,
        categoria: "maderas"
    },
    {
        id: 329,
        nombre: "MELAMINA CEREZO 18 MM MASISA",
        img: "https://savec.pe/cdn/downloads/productos/P_1036_0.jpg",
        unidadMedida: "PLANCHA",
        stock: 12.5,
        precioVenta: 254,
        precioMinimo: 249,
        categoria: "maderas"
    },
    {
        id: 330,
        nombre: "MELAMINA CEREZO NATURAL VESTO",
        img: "https://arcosac.com/wp-content/uploads/2022/09/CEREZO-NATURAL-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 20.5,
        precioVenta: 247.5,
        precioMinimo: 242.5,
        categoria: "maderas"
    },
    {
        id: 331,
        nombre: "MELAMINA CHANTILLI DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8MdCQxbNQuVKHlpIqRlJT5dr59eQZ5tsMVg&s",
        unidadMedida: "PLANCHA",
        stock: 21,
        precioVenta: 245,
        precioMinimo: 240,
        categoria: "maderas"
    },
    {
        id: 332,
        nombre: "MELAMINA COIMBRA PG BISON",
        img: "https://www.boardmaster.co.za/wp-content/uploads/2021/05/coimbra-melamine-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 13.5,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "maderas"
    },
    {
        id: 333,
        nombre: "MELAMINA CUBO FAPLAC",
        img: "https://amazonik.com.pe/wp-content/uploads/2024/10/COLORES-AMAZONIK-WEB_0011_CUBOS-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 34,
        precioVenta: 230,
        precioMinimo: 225,
        categoria: "maderas"
    },
    {
        id: 334,
        nombre: "MELAMINA DAMASKO FAPLAC",
        img: "https://amazonik.com.pe/wp-content/uploads/2024/10/COLORES-AMAZONIK-WEB_0033_DAMASKO-AMAZONICO.jpg",
        unidadMedida: "PLANCHA",
        stock: 13,
        precioVenta: 230,
        precioMinimo: 225,
        categoria: "maderas"
    },
    {
        id: 335,
        nombre: "MELAMINA DELFIN ARENA T.HISPANOS",
        img: "https://media.falabella.com/sodimacPE/427928X_1/w=800,h=800,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 249,
        precioMinimo: 2379,
        categoria: "maderas"
    },
    {
        id: 336,
        nombre: "MELAMINA ENTABLADO NATURAL FAPLAC",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/sangria-inspiracion-clasica-270x270_c.jpg",
        unidadMedida: "PLANCHA",
        stock: 164.5,
        precioVenta: 226.5,
        precioMinimo: 216.5,
        categoria: "maderas"
    },
    {
        id: 337,
        nombre: "MELAMINA ENTABLADO NATURAL T. HISPANOS",
        img: "https://media.falabella.com/sodimacPE/4273516_01/w=1500,h=1500,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 249,
        precioMinimo: 237.9,
        categoria: "maderas"
    },
    {
        id: 338,
        nombre: "MELAMINA ESPRESSO VESTO",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Espresso-700x700-1-600x600.jpg",
        unidadMedida: "PLANCHA",
        stock: 11,
        precioVenta: 248.5,
        precioMinimo: 243,
        categoria: "maderas"
    },
    {
        id: 339,
        nombre: "MELAMINA FLORESTA FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGsjfPxPhWQBPXrcVyZF85X4xeKrQZpAzUgA&s",
        unidadMedida: "PLANCHA",
        stock: 83,
        precioVenta: 226.5,
        precioMinimo: 216.5,
        categoria: "maderas"
    },
    {
        id: 340,
        nombre: "MELAMINA FLORESTA T. HISPANOS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzDy1dOZjhOGRrDSILPypfn0Vz-fCEGfcviA&s",
        unidadMedida: "PLANCHA",
        stock: 2,
        precioVenta: 243,
        precioMinimo: 232,
        categoria: "maderas"
    },
    {
        id: 341,
        nombre: "MELAMINA FORMATO 6X8 MASISA (PROMOCION)",
        img: "https://www.tymforest.com/imagesv2/tymforest/trim:white/600/32c04122-a9c1-4179-a42f-c8b846ddc1ad/MMDP35MSA.jpg",
        unidadMedida: "PLANCHA",
        stock: 0.5,
        precioVenta: 135,
        precioMinimo: 135,
        categoria: "maderas"
    },
    {
        id: 342,
        nombre: "MELAMINA FRESNO EUROPEO VESTO",
        img: "https://arcosac.com/wp-content/uploads/2022/09/FRESNO-EUROPEO.jpg",
        unidadMedida: "PLANCHA",
        stock: 18,
        precioVenta: 266,
        precioMinimo: 260,
        categoria: "maderas"
    },
    {
        id: 343,
        nombre: "MELAMINA FUCSIA DURATEX",
        img: "https://carpintec.com.pe/cdn/shop/files/Tapa_tornillo_melamina_fucsia_512x512.jpg?v=1717540539",
        unidadMedida: "PLANCHA",
        stock: 6.5,
        precioVenta: 240,
        precioMinimo: 230,
        categoria: "maderas"
    },
    {
        id: 344,
        nombre: "MELAMINA GRAFITO DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU9ecemm6BlAF6KH4_WvT52U_5KscCyBeG3A&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 240,
        precioMinimo: 2345,
        categoria: "maderas"
    },
    {
        id: 345,
        nombre: "MELAMINA GRIGIO 18 MM MASISA",
        img: "https://arcosac.com/wp-content/uploads/2024/02/MELMAS002013-MASISA-18MM-NOGAL-CENIZAGRIGIO-2.14X2.50.jpg",
        unidadMedida: "PLANCHA",
        stock: 14,
        precioVenta: 261,
        precioMinimo: 255.5,
        categoria: "maderas"
    },
    {
        id: 346,
        nombre: "MELAMINA GRIS CLARO PG BISON",
        img: "https://savec.pe/cdn/downloads/productos/P_1161_0.jpg",
        unidadMedida: "PLANCHA",
        stock: 9,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "maderas"
    },
    {
        id: 347,
        nombre: "MELAMINA GRIS DURATEX",
        img: "https://savec.pe/cdn/downloads/productos/P_1161_0.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 232,
        precioMinimo: 2255,
        categoria: "maderas"
    },
    {
        id: 348,
        nombre: "MELAMINA HARVARD CHERRY PG BISON",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOKkKr3qYVO-l1F9vVeLMPGdv1jPQkTknhAw&s",
        unidadMedida: "PLANCHA",
        stock: 12.5,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "maderas"
    },
    {
        id: 349,
        nombre: "MELAMINA HAYA VESTO",
        img: "https://arcosac.com/wp-content/uploads/2022/09/HAYA-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 21,
        precioVenta: 247.5,
        precioMinimo: 242,
        categoria: "maderas"
    },
    {
        id: 350,
        nombre: "MELAMINA HEURA DURATEX",
        img: "https://driplac.pe/wp-content/uploads/2023/08/Melaminas-tablemac-heura.jpg",
        unidadMedida: "PLANCHA",
        stock: 0.5,
        precioVenta: 240,
        precioMinimo: 235,
        categoria: "maderas"
    },
    {
        id: 351,
        nombre: "MELAMINA HUMO DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS191bTHowHNNGSGphYJTVccvAXOs49KckCKQ&s",
        unidadMedida: "PLANCHA",
        stock: 18,
        precioVenta: 245,
        precioMinimo: 240,
        categoria: "maderas"
    },
    {
        id: 352,
        nombre: "MELAMINA IBIZA DURATEX",
        img: "https://images.tcdn.com.br/img/img_prod/720163/mdf_2f_ibiza_duratex_5009283_1_9a18c5727301f94be7210eef3b1b91c5.jpg",
        unidadMedida: "PLANCHA",
        stock: 8,
        precioVenta: 245,
        precioMinimo: 240,
        categoria: "maderas"
    },
    {
        id: 353,
        nombre: "MELAMINA IBIZA FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkk16ybpIRK1K0Yg3oEAYqb8zeOtSkcOctog&s",
        unidadMedida: "PLANCHA",
        stock: 48.5,
        precioVenta: 230,
        precioMinimo: 225,
        categoria: "maderas"
    },
    {
        id: 354,
        nombre: "MELAMINA ICARO T. HISPANOS",
        img: "https://martin.com.pe/198-large_default/melamina-icaro-tableros-hispanos-210-x-244-18-mm.jpg",
        unidadMedida: "PLANCHA",
        stock: 12,
        precioVenta: 270,
        precioMinimo: 264.5,
        categoria: "maderas"
    },
    {
        id: 355,
        nombre: "MELAMINA INHOTIM DURATEX",
        img: "https://tablerosdelvalle.tiendada.com/api/scrooge/file/FL-45E97684?v=-1",
        unidadMedida: "PLANCHA",
        stock: 14,
        precioVenta: 240,
        precioMinimo: 235,
        categoria: "maderas"
    },
    {
        id: 356,
        nombre: "MELAMINA INVIERNO 18 MM TABLEROS PERUANOS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7dIWWDCR__YhWPFckGJHrgsJHdSyg7kOvEQ&s",
        unidadMedida: "PLANCHA",
        stock: 5,
        precioVenta: 210,
        precioMinimo: 210,
        categoria: "maderas"
    },
    {
        id: 357,
        nombre: "MELAMINA LILA FAPLAC",
        img: "https://arauco.com/argentina/wp-content/uploads/sites/15/2018/01/faplac-lila-productos-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 12,
        precioVenta: 226.5,
        precioMinimo: 221.5,
        categoria: "maderas"
    },
        {
        id: 358,
        nombre: "PANEL MARMOL S1650",
        img: "https://arteck.com.ar/wp-content/uploads/2025/08/PLACAS-SIMIL-MARMOL.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 90,
        precioMinimo: 90,
        categoria: "paneles"
    },
    {
        id: 359,
        nombre: "PANEL PIEDRA CINCELADA PC-S-1",
        img: "https://media.falabella.com/sodimacPE/4262166_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 53.5,
        precioMinimo: 52.5,
        categoria: "paneles"
    },
    {
        id: 360,
        nombre: "PARANTE CONSTRUTEK 64 X 38 X 0.45 X 3.00 MTS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTk2iovbIPqBjimHsu5idXW6RMXOyw4S69Mg&s",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 14,
        precioMinimo: 12.9,
        categoria: "construccion"
    },
    {
        id: 361,
        nombre: "PASACABLE ALMENDRA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5W7Ndbh5dnxsna8Lss9659Kj4HUOxmcjmHg&s",
        unidadMedida: "UNIDADES",
        stock: 9,
        precioVenta: 1,
        precioMinimo: 0.8,
        categoria: "electricidad"
    },
    {
        id: 362,
        nombre: "PASACABLE AZUL",
        img: "https://grupocasalima.com/wp-content/uploads/2022/10/wincha-pasacable-forrado-con-PVC.webp",
        unidadMedida: "UNIDADES",
        stock: 47,
        precioVenta: 1,
        precioMinimo: 0.8,
        categoria: "electricidad"
    },
    {
        id: 363,
        nombre: "PASACABLE HAYA",
        img: "https://ihnlver43yzmlyywutd270y.blob.core.windows.net/azureimages/400Wx400H/G10_9131029_kstbuche_TA_shop.jpg",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 1,
        precioMinimo: 1,
        categoria: "electricidad"
    },
    {
        id: 364,
        nombre: "PASACABLE MARRON",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx6Cb4dFDLFFxhHMoGXFWVRU2zBcCrAA1pBA&s",
        unidadMedida: "UNIDADES",
        stock: 22,
        precioVenta: 1,
        precioMinimo: 0.8,
        categoria: "electricidad"
    },
    {
        id: 365,
        nombre: "PASACABLE MARRON CLARO",
        img: "https://m.media-amazon.com/images/I/51yKwkTcrnL.jpg",
        unidadMedida: "UNIDADES",
        stock: 78,
        precioVenta: 1,
        precioMinimo: 0.8,
        categoria: "electricidad"
    },
    {
        id: 366,
        nombre: "PASACABLE NEGRO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF2e0QHneMR9wOzO59BwY2RxC88zXhuvgAtw&s",
        unidadMedida: "UNIDADES",
        stock: 20,
        precioVenta: 1,
        precioMinimo: 0.8,
        categoria: "electricidad"
    },
    {
        id: 367,
        nombre: "PEGAMENTO DE CONTACTO 1/32 AFRICANO'S",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/africano-1-320601.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 4.7,
        precioMinimo: 4.1,
        categoria: "adhesivos"
    },
    {
        id: 368,
        nombre: "PEGAMENTO DE CONTACTO 1/64 AFRICANO'S",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/no9ihbsyriqpsjwvzh63152.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 1.9,
        precioMinimo: 1.7,
        categoria: "adhesivos"
    },
    {
        id: 369,
        nombre: "PEGAMENTO DE CONTACTO 1/8 AFRICANO'S",
        img: "https://dojiw2m9tvv09.cloudfront.net/53108/product/cemento-de-contacto-1-galon-africano-fainsa0952.jpeg",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 12.8,
        precioMinimo: 12,
        categoria: "adhesivos"
    },
    {
        id: 370,
        nombre: "PEGATODO INSTANTANEO 3G KANUFF 0020104200700",
        img: "https://cdn.ardiles.pe/productos/xl/pegatodo-instantaneo-3g-knauff-0020104200700-4-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 75,
        precioVenta: 2.5,
        precioMinimo: 2.4,
        categoria: "adhesivos"
    },
    {
        id: 371,
        nombre: "PERCHERO DE ACERO INOX. 1\" 45G",
        img: "https://vainsape.vtexassets.com/arquivos/ids/158053/perchero-acero-inox-216.jpg?v=638779125861400000",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 3.5,
        precioMinimo: 2.9,
        categoria: "organizacion"
    },
    {
        id: 372,
        nombre: "PERCHERO DE ACERO INOX. 1\" 70G",
        img: "https://decorinox.pe/wp-content/uploads/2021/02/Perchero-grande-de-acero-JR.png",
        unidadMedida: "UNIDADES",
        stock: 78,
        precioVenta: 6.6,
        precioMinimo: 5.4,
        categoria: "organizacion"
    },
    {
        id: 373,
        nombre: "PERCHERO DE ALUMINIO 1\" 70G",
        img: "https://www.ferropolis.pe/cdn/shop/products/79-821-1.jpg?v=1650655039",
        unidadMedida: "UNIDADES",
        stock: 36,
        precioVenta: 7,
        precioMinimo: 5.7,
        categoria: "organizacion"
    },
    {
        id: 374,
        nombre: "PERCHERO DE ALUMINIO PESADO",
        img: "https://tasayco.com.pe/wp-content/uploads/2024/01/ADB69100000.jpg",
        unidadMedida: "UNIDADES",
        stock: 1,
        precioVenta: 6.8,
        precioMinimo: 5.6,
        categoria: "organizacion"
    },
    {
        id: 375,
        nombre: "PERCHERO LISO CUADRADO 1\" BH-018-3M",
        img: "https://media.falabella.com/sodimacPE/4134370_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 40,
        precioVenta: 9.5,
        precioMinimo: 8,
        categoria: "organizacion"
    },
    {
        id: 376,
        nombre: "PERCHERO LISO REDONDO 1\" BH-019-3M",
        img: "https://promart.vteximg.com.br/arquivos/ids/6757016/102332.jpg?v=638126805193930000",
        unidadMedida: "UNIDADES",
        stock: 36,
        precioVenta: 9.4,
        precioMinimo: 8,
        categoria: "organizacion"
    },
    {
        id: 377,
        nombre: "PERFIL 4 GRIS ETERNIT 1.10 X 3.05 X 04 MM",
        img: "https://promart.vteximg.com.br/arquivos/ids/7947940/22481.jpg?v=638496005049030000",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 56.4,
        precioMinimo: 55.2,
        categoria: "construccion"
    },
    {
        id: 378,
        nombre: "PISTOLA DE CALOR 2000W C/ ACC HG200078",
        img: "https://promart.vteximg.com.br/arquivos/ids/7776180-444-444/image-e3399e650c914fe288b7496fd3c24a47.jpg?v=638410369365030000",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 78.5,
        precioMinimo: 75.6,
        categoria: "herramientas electricas"
    },
    {
        id: 379,
        nombre: "PISTOLA PARA SILICONA REFORZADA 1700106200686",
        img: "https://savec.pe/cdn/downloads/productos/P_4_0.jpg",
        unidadMedida: "UNIDADES",
        stock: 9,
        precioVenta: 8.5,
        precioMinimo: 7.5,
        categoria: "herramientas"
    },
    {
        id: 380,
        nombre: "PISTOLA PARA SILICONA TIPO ESQUELETO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGWbj8SAhB_n0HEW8wEm-xMeDyejLzvLF3aQ&s",
        unidadMedida: "UNIDADES",
        stock: 25,
        precioVenta: 7.5,
        precioMinimo: 6.7,
        categoria: "herramientas"
    },
    {
        id: 381,
        nombre: "PISTON DE AIRE 10 KG",
        img: "https://martin.com.pe/108-large_default/piston-de-aire-b-redonda-apert-arriba-lecco-10-kg.jpg",
        unidadMedida: "UNIDADES",
        stock: 285,
        precioVenta: 3.3,
        precioMinimo: 2.7,
        categoria: "herramientas"
    },
    {
        id: 382,
        nombre: "PISTON DE AIRE 12 KG",
        img: "https://media.falabella.com/sodimacPE/3580830_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 233,
        precioVenta: 3.3,
        precioMinimo: 2.7,
        categoria: "herramientas"
    },
    {
        id: 383,
        nombre: "PISTON DE AIRE 6 KG",
        img: "https://www.ferropolis.pe/cdn/shop/files/875912X_01.jpg?v=1703184791",
        unidadMedida: "UNIDADES",
        stock: 325,
        precioVenta: 3.3,
        precioMinimo: 2.7,
        categoria: "herramientas"
    },
    {
        id: 384,
        nombre: "PISTON DE AIRE 8 KG",
        img: "https://http2.mlstatic.com/D_Q_NP_878979-MLU71665305083_092023-O.webp",
        unidadMedida: "UNIDADES",
        stock: 322,
        precioVenta: 3.3,
        precioMinimo: 2.7,
        categoria: "herramientas"
    },
    {
        id: 385,
        nombre: "PLANCHA DE YESO EXTRALIVIANA ST GYPLAC 12.7 MM",
        img: "https://promart.vteximg.com.br/arquivos/ids/8550084-700-700/30102.jpg?v=638727513841270000",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 33.6,
        precioMinimo: 33.2,
        categoria: "construccion"
    },
    {
        id: 386,
        nombre: "PLATINA 100 MM",
        img: "https://www.ferropolis.pe/cdn/shop/files/23760_3d080cd8-ab57-4a5d-a533-4d3e80dcd714.jpg?v=1694118795",
        unidadMedida: "UNIDADES",
        stock: 100,
        precioVenta: 2.50,
        precioMinimo: 2,
        categoria: "ferreteria"
    },
    {
        id: 387,
        nombre: "PLATINA 40 MM",
        img: "https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/201610/20/00117205901717____1__440x440.jpg",
        unidadMedida: "UNIDADES",
        stock: 87,
        precioVenta: 1.20,
        precioMinimo: 0.8,
        categoria: "ferreteria"
    },
    {
        id: 388,
        nombre: "PLATINA 60 MM",
        img: "https://media.falabella.com/sodimacPE/4339541_01/w=240,h=240,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 84,
        precioVenta: 1.50,
        precioMinimo: 1.2,
        categoria: "ferreteria"
    },
    {
        id: 389,
        nombre: "PLATINA 80 MM",
        img: "https://www.ferropolis.pe/cdn/shop/products/23760.jpg?v=1643403291",
        unidadMedida: "UNIDADES",
        stock: 96,
        precioVenta: 2,
        precioMinimo: 1.5,
        categoria: "ferreteria"
    },
    {
        id: 390,
        nombre: "PLYNOVO SUPER 18 MM",
        img: "https://media.falabella.com/sodimacPE/2240327_26/w=800,h=800,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 30,
        precioVenta: 130,
        precioMinimo: 128,
        categoria: "maderas"
    },
    {
        id: 391,
        nombre: "PLYWOOD 12 MM",
        img: "https://promart.vteximg.com.br/arquivos/ids/600971/36969.jpg?v=637420847214170000",
        unidadMedida: "PLANCHA",
        stock: 41,
        precioVenta: 120,
        precioMinimo: 115,
        categoria: "maderas"
    },
    {
        id: 392,
        nombre: "PLYWOOD 15 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbGjCCqgFRkvHzGdTdkC29KFqOxNkXLJ8_wg&s",
        unidadMedida: "PLANCHA",
        stock: 35,
        precioVenta: 140,
        precioMinimo: 136,
        categoria: "maderas"
    },
    {
        id: 393,
        nombre: "PLYWOOD 18 MM",
        img: "https://www.myhandymans.com/wp-content/uploads/2018/10/WBP-Plywood.jpg",
        unidadMedida: "PLANCHA",
        stock: 23,
        precioVenta: 163,
        precioMinimo: 160,
        categoria: "maderas"
    },
    {
        id: 394,
        nombre: "PLYWOOD 9 MM",
        img: "https://diybuildingsupplies.co.uk/cdn/shop/files/9mm-plywood.webp?v=1759866629&width=1214",
        unidadMedida: "PLANCHA",
        stock: 86,
        precioVenta: 75,
        precioMinimo: 73,
        categoria: "maderas"
    },
    {
        id: 395,
        nombre: "PLYWOOD FILM 18 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_OaAjyYAyCZmdYgDpRqhr5lxeEwlnkrSBSg&s",
        unidadMedida: "PLANCHA",
        stock: 17,
        precioVenta: 95,
        precioMinimo: 90,
        categoria: "maderas"
    },
    {
        id: 396,
        nombre: "PRECINTO SEGURIDAD NEGRO 3.6MM X 200MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDDWzEngOsCAvbNgDZVGsBfChW6t-jqQ0hNQ&s",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 7,
        precioMinimo: 6,
        categoria: "electricidad"
    },
    {
        id: 397,
        nombre: "PRECINTO SEGURIDAD NEGRO 3.6MM X 300MM",
        img: "https://promart.vteximg.com.br/arquivos/ids/429823-380-380/88304.jpg?v=637232686774000000",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 8,
        precioMinimo: 7,
        categoria: "electricidad"
    },
    {
        id: 398,
        nombre: "PRECINTO SEGURIDAD NEGRO 3.6MM X 400MM",
        img: "https://promart.vteximg.com.br/arquivos/ids/429811-380-380/88298.jpg?v=637232686555130000",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 5.5,
        precioMinimo: 5,
        categoria: "electricidad"
    },
    {
        id: 399,
        nombre: "PRECINTO SEGURIDAD TRANS. 3.6MM X 200MM",
        img: "https://promart.vteximg.com.br/arquivos/ids/8128482-380-380/88307.jpg?v=638617661262570000",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 7,
        precioMinimo: 6,
        categoria: "electricidad"
    },
    {
        id: 400,
        nombre: "PRECINTO SEGURIDAD TRANS. 3.6MM X 300MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEy_PXbuKnGokYlWbw86wFHVsc0DFZaj9gAw&s",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 8,
        precioMinimo: 7,
        categoria: "electricidad"
    },
    {
        id: 401,
        nombre: "PRECINTO SEGURIDAD TRANS. 3.6MM X 400MM",
        img: "https://media.falabella.com/falabellaPE/121684136_01/w=1500,h=1500,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 5.5,
        precioMinimo: 5,
        categoria: "electricidad"
    },
    {
        id: 402,
        nombre: "PRENSA ESQUINERA 3\" ALUMINIO 17690",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9eJds8bBjAij9Ta9_8LwK1zc_8D2B-dl4lw&s",
        unidadMedida: "UNIDADES",
        stock: 19,
        precioVenta: 25,
        precioMinimo: 23,
        categoria: "herramientas"
    },
    {
        id: 403,
        nombre: "PRENSA RESORTE 6\" 1400102140602",
        img: "https://carpintec.com.pe/cdn/shop/files/Prensa_rapida_tipo_resorte_6_Truper_1024x1024.jpg?v=1762977729",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 12.5,
        precioMinimo: 10,
        categoria: "herramientas"
    },
    {
        id: 404,
        nombre: "PUNTA DESTORNILLADOR PZ2 HER-ST0-0346",
        img: "https://carpintec.com.pe/cdn/shop/files/Punta_atornillador_PZ2_x_2_Truper_1024x1024.jpg?v=1762365902",
        unidadMedida: "UNIDADES",
        stock: 97,
        precioVenta: 0.7,
        precioMinimo: 0.6,
        categoria: "herramientas"
    },
    {
        id: 405,
        nombre: "PUNTA POZI 2\" X 25 MM 2608521222-819 BOSCK",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfwnq2uVHPcxzShuFx0D8ljKWdEV7cku_abA&s",
        unidadMedida: "UNIDADES",
        stock: 98,
        precioVenta: 2.4,
        precioMinimo: 2,
        categoria: "herramientas"
    },
    {
        id: 406,
        nombre: "REJILLA ALUMINIO 5 LINEAS 50 X 50",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkE0Ao8WsX3oGHztj9fnOBEFhSCg8EdOzBTg&s",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 7,
        precioMinimo: 6.5,
        categoria: "electricidad"
    },
    {
        id: 407,
        nombre: "REJILLA ALUMINIO 5 LINEAS 50 X 200",
        img: "https://arcosac.com/wp-content/uploads/2024/01/FERREJ005004-REJILLA-DE-ALUMINIO-BLANCA-480X80MM.jpg",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 8,
        precioMinimo: 7.5,
        categoria: "electricidad"
    },
    {
        id: 408,
        nombre: "REJILLA ALUMINIO 5 LINEAS 50 X 250",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThNWi4nwudP4aG77oFxw2G44BJ7PIisMH5wQ&s",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 9,
        precioMinimo: 8.5,
        categoria: "electricidad"
    },
    {
        id: 409,
        nombre: "REJILLA ALUMINIO 5 LINEAS 50 X 300",
        img: "https://arcosac.com/wp-content/uploads/2022/09/FERREJ005001-REJILLA-DE-ALUMINIO-250X80MM-390x293.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 10,
        precioMinimo: 9,
        categoria: "electricidad"
    },
    {
        id: 410,
        nombre: "REJILLA ALUMINIO 5 LINEAS 80 X 150",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/gsc-115510392-1148559-14051.jpg",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 8,
        precioMinimo: 7.5,
        categoria: "electricidad"
    },
    {
        id: 411,
        nombre: "REJILLA ALUMINIO 5 LINEAS 80 X 200",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/8x205695.jpg",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 9,
        precioMinimo: 8.5,
        categoria: "electricidad"
    },
    {
        id: 412,
        nombre: "REJILLA ALUMINIO 5 LINEAS 80 X 250",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGglW7YAJ-GvRVLQJhObIonGjZMT2szDkDDw&s",
        unidadMedida: "UNIDADES",
        stock: 4,
        precioVenta: 10,
        precioMinimo: 9,
        categoria: "electricidad"
    },
    {
        id: 413,
        nombre: "RIEL COLGANTE ACERO U-20 X 3 MTS (SF 188- SF 1408)",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxmcaeuq_CJvUT988_hTrLS-VqsSwllLm_Dw&s",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 20,
        precioMinimo: 18.5,
        categoria: "organizacion"
    },
    {
        id: 414,
        nombre: "RIEL COLGANTE DE ACERO U-100 DE 3 MTS (SF 199-1)",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK6dFIp6z0TwfL3Z9f8W-XWY2dOopYMQFCdw&s",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 64.5,
        precioMinimo: 59.5,
        categoria: "organizacion"
    },
    {
        id: 415,
        nombre: "RIEL CONSTRUTEK 65 X 25 X 0.45 X 3.00 MTS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdA1ceWpnx0BmNS9ml-sTnYEbEl1uas8k7Kg&s",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 11.1,
        precioMinimo: 10.3,
        categoria: "construccion"
    },
    {
        id: 416,
        nombre: "SERRUCHO CARPINTERO 18\" M/MADERA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMy3H6SLrcwd3sFfd7Eg6gBl8QFI8qVBiB8Q&s",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 15.5,
        precioMinimo: 13,
        categoria: "herramientas"
    },
    {
        id: 417,
        nombre: "SERRUCHO CARPINTERO 20\" M/MADERA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2pkVWsKApDXp8rQjmQS2mx-NvKQn0_T1jIA&s",
        unidadMedida: "UNIDADES",
        stock: 8,
        precioVenta: 17.8,
        precioMinimo: 15,
        categoria: "herramientas"
    },
        {
        id: 418,
        nombre: "TIRADOR BARRA PESADO 19.6 CM",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_recto_pesado_acero_inoxidable_135mm_512x512.png?v=1734646437",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 5.5,
        precioMinimo: 4.5,
        categoria: "herrajes"
    },
    {
        id: 419,
        nombre: "TIRADOR BARRA PESADO 22.6 CM",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_recto_pesado_acero_inoxidable_300mm_1200x1200.jpg?v=1734646524",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 5.9,
        precioMinimo: 4.9,
        categoria: "herrajes"
    },
    {
        id: 420,
        nombre: "TIRADOR BARRA PESADO 30 CM",
        img: "https://media.falabella.com/sodimacPE/2154366_01/w=1500,h=1500,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 10,
        precioMinimo: 0,
        categoria: "herrajes"
    },
    {
        id: 421,
        nombre: "TIRADOR BARRA PESADO 9.6 CM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSva-S_uOINh1h014_tWlOKp_NKHb-rWffC_A&s",
        unidadMedida: "UNIDADES",
        stock: 79,
        precioVenta: 3.5,
        precioMinimo: 2.9,
        categoria: "herrajes"
    },
    {
        id: 422,
        nombre: "TIRADOR CORBATA 9.6 CM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsmoqlPgPd-SPcfHxZ3K9NmoDEuhKfLo75mQ&s",
        unidadMedida: "UNIDADES",
        stock: 308,
        precioVenta: 2.5,
        precioMinimo: 2,
        categoria: "herrajes"
    },
    {
        id: 423,
        nombre: "TIRADOR CURVO SATINADO MARRON 12.8",
        img: "",
        unidadMedida: "UNIDADES",
        stock: 17,
        precioVenta: 5.8,
        precioMinimo: 47,
        categoria: "herrajes"
    },
    {
        id: 424,
        nombre: "TIRADOR CURVO SATINADO MARRON 9.6",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT40gAenGlZe6XVGKgJuHxq4e7QcOQ3Be2uJw&s",
        unidadMedida: "UNIDADES",
        stock: 71,
        precioVenta: 3,
        precioMinimo: 2.5,
        categoria: "herrajes"
    },
    {
        id: 425,
        nombre: "TIRADOR DEDAL ACERO (TD-23)",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_perilla_dedo_acero_inoxidable_1_685x600.jpg?v=1734645401",
        unidadMedida: "UNIDADES",
        stock: 22,
        precioVenta: 2.3,
        precioMinimo: 2,
        categoria: "herrajes"
    },
    {
        id: 426,
        nombre: "TIRADOR DENVER NEGRO D20 X H 23MM (TDVN-D20)",
        img: "https://promart.vteximg.com.br/arquivos/ids/7779006/155357.jpg?v=638411831545270000",
        unidadMedida: "UNIDADES",
        stock: 34,
        precioVenta: 2.5,
        precioMinimo: 2.3,
        categoria: "herrajes"
    },
    {
        id: 427,
        nombre: "TIRADOR EN U CROMADO ALUMINIO 12.8",
        img: "https://arcosac.com/wp-content/uploads/2024/01/FERTIR001103-FERTI001902-TIRADOR-EN-U-CROMADO-96MM.png",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 5.8,
        precioMinimo: 4.7,
        categoria: "herrajes"
    },
    {
        id: 428,
        nombre: "TIRADOR EN U CROMADO ALUMINIO 9.6",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzGm9Cz8m5kw8ovH7cxFtucXYiATEefT7dEw&s",
        unidadMedida: "UNIDADES",
        stock: 54,
        precioVenta: 3,
        precioMinimo: 2.4,
        categoria: "herrajes"
    },
    {
        id: 429,
        nombre: "TIRADOR EN U MATE 6.3",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnvnL_KPQEPbuWjHoqX1RSBXHmu28looHIRg&s",
        unidadMedida: "UNIDADES",
        stock: 99,
        precioVenta: 1.5,
        precioMinimo: 1.3,
        categoria: "herrajes"
    },
    {
        id: 430,
        nombre: "TIRADOR EN U MATE CROMADO 6.5",
        img: "https://www.importadoralitani.com/web/image/product.template/5648/image_1920?unique=1784a3a",
        unidadMedida: "UNIDADES",
        stock: 87,
        precioVenta: 1.5,
        precioMinimo: 1.3,
        categoria: "herrajes"
    },
    {
        id: 431,
        nombre: "TIRADOR LAZO CROMADO 9.6",
        img: "https://media.falabella.com/sodimacPE/123005_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 33,
        precioVenta: 2.8,
        precioMinimo: 2.3,
        categoria: "herrajes"
    },
    {
        id: 432,
        nombre: "TIRADOR OVALADO CON CURVA CROMADO MATE 9.6",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_de_plastico_ovalado_grande_cromado_512x512.png?v=1735338472",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 2.9,
        precioMinimo: 2.4,
        categoria: "herrajes"
    },
    {
        id: 433,
        nombre: "TIRADOR OVALADO CON NUDOS SATINADO NIQUELADO",
        img: "https://promart.vteximg.com.br/arquivos/ids/2064990-700-700/36778.jpg?v=637675197831530000",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 2.9,
        precioMinimo: 2.4,
        categoria: "herrajes"
    },
    {
        id: 434,
        nombre: "TIRADOR OVALADO EN PUNTA",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_de_plastico_ovalado_con_stovebolt_blanco_700x700.png?v=1735338615",
        unidadMedida: "UNIDADES",
        stock: 7,
        precioVenta: 2.8,
        precioMinimo: 2.3,
        categoria: "herrajes"
    },
    {
        id: 435,
        nombre: "TIRADOR OVALADO EN U HAYA CENTRAL 16.1",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_de_plastico_ovalado_peque_o_cerezo_1200x1200.png?v=1735338296",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 6,
        precioMinimo: 5,
        categoria: "herrajes"
    },
    {
        id: 436,
        nombre: "TIRADOR OVALADO MATE CROMADO",
        img: "https://arcosac.com/wp-content/uploads/2024/01/FERTIR002016-17-18-19-TIRADOR-INOX-19X200MM-390x293.png",
        unidadMedida: "UNIDADES",
        stock: 23,
        precioVenta: 2.9,
        precioMinimo: 2.4,
        categoria: "herrajes"
    },
    {
        id: 437,
        nombre: "TIRADOR PERILLA CROMADO (TP-CRO1)",
        img: "https://arcosac.com/wp-content/uploads/2024/01/FERTIR002081-2082-047-049-TIRADOR-PERILLA-CROMADO-15-22MM-DM.png",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 2.5,
        precioMinimo: 2,
        categoria: "herrajes"
    },
    {
        id: 438,
        nombre: "TIRADOR TINA 12.8 CM",
        img: "https://carpintec.com.pe/cdn/shop/files/Tinaaceroinoxidablerectangular96mm_1200x1200.jpg?v=1714428212",
        unidadMedida: "UNIDADES",
        stock: 305,
        precioVenta: 3.8,
        precioMinimo: 3.1,
        categoria: "herrajes"
    },
    {
        id: 439,
        nombre: "TIRADOR TINA 16.0 CM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ezIu5PudBMaCZsXX3BKV7O4STceHq1E5hA&s",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 4.5,
        precioMinimo: 3.7,
        categoria: "herrajes"
    },
    {
        id: 440,
        nombre: "TIRADOR TINA CROMADO 9.6 CM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZzxVIo4N9pdiWGRIAvs5iU2izm5dMc8izYA&s",
        unidadMedida: "UNIDADES",
        stock: 461,
        precioVenta: 2.3,
        precioMinimo: 2,
        categoria: "herrajes"
    },
    {
        id: 441,
        nombre: "TIRALINEAS SM C/ D PLASTICO INCLUYE GIS T28574",
        img: "https://mundoconstructor.com.pe/wp-content/uploads/2024/11/TL-50-1536x1536.jpg",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 15,
        precioMinimo: 13,
        categoria: "herramientas"
    },
    {
        id: 442,
        nombre: "TOMACORRIENTE DOBLE P/EMP 1660104046191",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT73oRHgCZYNCaXS7E-Wmx56uMD_UZ8CDQMTw&s",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 2.5,
        precioMinimo: 2.3,
        categoria: "electricidad"
    },
    {
        id: 443,
        nombre: "TOMACORRIENTE SIMPLE P/EMP 1660104046189",
        img: "https://ferreman.pe/wp-content/uploads/2023/07/445304_01.jpg",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 2,
        precioMinimo: 1.9,
        categoria: "electricidad"
    },
    {
        id: 444,
        nombre: "TOMACORRIENTE SIMPLE P/SOB 1660104046199",
        img: "https://promart.vteximg.com.br/arquivos/ids/8827871-700-700/115850.jpg?v=638826809045600000",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 1.8,
        precioMinimo: 1.6,
        categoria: "electricidad"
    },
    {
        id: 445,
        nombre: "TOMACORRIENTE TRIPLE P/SOB 1660104046159",
        img: "https://cdn.ardiles.pe/productos/ml/tomacorriente-triple-p-sob-home-light-1660104046159-2-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 10,
        precioVenta: 2.6,
        precioMinimo: 2.5,
        categoria: "electricidad"
    },
    {
        id: 446,
        nombre: "TORNILLO 3.5 X 12",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5GwyCltmT2JqD7--5tauVatUMFNxpll2ntQ&s",
        unidadMedida: "UNIDADES",
        stock: 40,
        precioVenta: 1.6,
        precioMinimo: 1.3,
        categoria: "tornilleria"
    },
    {
        id: 447,
        nombre: "TORNILLO 3.5 X 15",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZJZJQdfwnN7e_GAQOdZhFsrlKX_IbCN4-3Q&s",
        unidadMedida: "GRAMOS",
        stock: 1998,
        precioVenta: 2,
        precioMinimo: 1.6,
        categoria: "tornilleria"
    },
    {
        id: 448,
        nombre: "TORNILLO 3.5 X 20",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbcqwkdX1qT0sIA_8AfUoTHquBzsaRbw3aDQ&s",
        unidadMedida: "UNIDADES",
        stock: 27,
        precioVenta: 2.4,
        precioMinimo: 2,
        categoria: "tornilleria"
    },
    {
        id: 449,
        nombre: "TORNILLO 3.5 X 25",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjNkVjrROITuP1PPIQJpo6G08djq_Lzqpd8A&s",
        unidadMedida: "GRAMOS",
        stock: 93,
        precioVenta: 3.5,
        precioMinimo: 2.8,
        categoria: "tornilleria"
    },
    {
        id: 450,
        nombre: "TORNILLO 3.5 X 30",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg8QD9o-bHBR-vM7jh1vick4JW7GsLwddjDA&s",
        unidadMedida: "UNIDADES",
        stock: 45.5,
        precioVenta: 3,
        precioMinimo: 2.5,
        categoria: "tornilleria"
    },
    {
        id: 451,
        nombre: "TORNILLO 3.5 X 35",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0A_eeNu8oxXwFS-duMn479OpDiAkzLONDsw&s",
        unidadMedida: "UNIDADES",
        stock: 50,
        precioVenta: 3.5,
        precioMinimo: 3,
        categoria: "tornilleria"
    },
    {
        id: 452,
        nombre: "TORNILLO 3.5 X 40",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ5yTjcLMk8-joflh07aKmZ03MmFF2Lyavrw&s",
        unidadMedida: "UNIDADES",
        stock: 25,
        precioVenta: 3.5,
        precioMinimo: 2.8,
        categoria: "tornilleria"
    },
    {
        id: 453,
        nombre: "TORNILLO 3.5 X 50",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1UA46vknBIbuI2vSV4dXvYSc3DLBrNhriYQ&s",
        unidadMedida: "UNIDADES",
        stock: 486,
        precioVenta: 5,
        precioMinimo: 4,
        categoria: "tornilleria"
    },
    {
        id: 454,
        nombre: "TORNILLO 3.5 X 50 DENTADO",
        img: "https://savec.pe/cdn/downloads/productos/P_383.jpg",
        unidadMedida: "UNIDADES",
        stock: 200,
        precioVenta: 5.1,
        precioMinimo: 4.1,
        categoria: "tornilleria"
    },
    {
        id: 455,
        nombre: "TORNILLO 4 X 16",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ8407N2aeQj1S0PVnw9vMQ6bjRCMgO__EeQ&s",
        unidadMedida: "UNIDADES",
        stock: 28,
        precioVenta: 2.2,
        precioMinimo: 1.8,
        categoria: "tornilleria"
    },
    {
        id: 456,
        nombre: "TORNILLO 4 X 20",
        img: "https://promart.vteximg.com.br/arquivos/ids/424946-444-444/15847.jpg?v=637231382978300000",
        unidadMedida: "GRAMOS",
        stock: 117.5,
        precioVenta: 3.7,
        precioMinimo: 3,
        categoria: "tornilleria"
    },
    {
        id: 457,
        nombre: "TORNILLO 4 X 20 DENTADO ALIRTON",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF-Qprgz3ttETT_22JlPRe6DCoOVWsMzzATw&s",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 4.2,
        precioMinimo: 3.4,
        categoria: "tornilleria"
    },
    {
        id: 458,
        nombre: "TORNILLO 4 X 25",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ6hg2QqeE6ei7pOwRvZ4zLoHShVftg_5Txg&s",
        unidadMedida: "UNIDADES",
        stock: 455,
        precioVenta: 3.2,
        precioMinimo: 2.7,
        categoria: "tornilleria"
    },
    {
        id: 459,
        nombre: "TORNILLO 4 X 30",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaWHhm3MsIhEl1HXrSigNNEpSf8K7rIDfiww&s",
        unidadMedida: "GRAMOS",
        stock: 1093.5,
        precioVenta: 4.6,
        precioMinimo: 3.6,
        categoria: "tornilleria"
    },
    {
        id: 460,
        nombre: "TORNILLO 4 X 30 DENTADO",
        img: "https://savec.pe/cdn/downloads/productos/P_1655_0.jpg",
        unidadMedida: "UNIDADES",
        stock: 1291,
        precioVenta: 4.8,
        precioMinimo: 3.8,
        categoria: "tornilleria"
    },
    {
        id: 461,
        nombre: "TORNILLO 4 X 40 ALITORN",
        img: "https://media.falabella.com/sodimacPE/2121743_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 216,
        precioVenta: 4.6,
        precioMinimo: 3.7,
        categoria: "tornilleria"
    },
    {
        id: 462,
        nombre: "TORNILLO 4 X 45",
        img: "https://http2.mlstatic.com/D_Q_NP_627850-MLU78578006055_082024-O.webp",
        unidadMedida: "UNIDADES",
        stock: 43,
        precioVenta: 5,
        precioMinimo: 4,
        categoria: "tornilleria"
    },
    {
        id: 464,
        nombre: "TORNILLO 4 X 50",
        img: "https://savec.pe/cdn/downloads/productos/P_486.jpg",
        unidadMedida: "GRAMOS",
        stock: 353,
        precioVenta: 5.4,
        precioMinimo: 4.3,
        categoria: "tornilleria"
    },
    {
        id: 465,
        nombre: "TORNILLO 4 X 50 DENTADO",
        img: "https://savec.pe/cdn/downloads/productos/P_530.jpg",
        unidadMedida: "UNIDADES",
        stock: 577.5,
        precioVenta: 5.4,
        precioMinimo: 4.3,
        categoria: "tornilleria"
    },
    {
        id: 466,
        nombre: "TORNILLO 5 X 30",
        img: "https://carpintec.com.pe/cdn/shop/files/Tornillo_para_madera_5.0x30mm_1200x1200.jpg?v=1745097504",
        unidadMedida: "UNIDADES",
        stock: 110,
        precioVenta: 5,
        precioMinimo: 4,
        categoria: "tornilleria"
    },
    {
        id: 467,
        nombre: "TORNILLO 5 X 40",
        img: "https://promart.vteximg.com.br/arquivos/ids/425058/16777.jpg?v=637231385984800000",
        unidadMedida: "UNIDADES",
        stock: 90,
        precioVenta: 10,
        precioMinimo: 8,
        categoria: "tornilleria"
    },
    {
        id: 469,
        nombre: "TORNILLO 5 X 50",
        img: "https://media.falabella.com/sodimacPE/2125331_12/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 48.5,
        precioVenta: 7,
        precioMinimo: 5.6,
        categoria: "tornilleria"
    },
    {
        id: 470,
        nombre: "TORNILLO 5 X 70",
        img: "https://media.falabella.com/sodimacPE/2125323_01/w=240,h=240,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 46.5,
        precioVenta: 12,
        precioMinimo: 9.5,
        categoria: "tornilleria"
    },
    {
        id: 471,
        nombre: "TORNILLO PUNTA FINA NEGRO 6 X 1 (DRYWALL)",
        img: "https://conselva.com/wp-content/uploads/2021/04/01148-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 67,
        precioVenta: 4.2,
        precioMinimo: 3.4,
        categoria: "tornilleria"
    },
    {
        id: 472,
        nombre: "TORNILLO PUNTA FINA NEGRO 7 X 7/16 (DRYWALL)",
        img: "https://martin.com.pe/36-large_default/tornillo-p-drywall-punta-fina-negro-7-x-7-16-11mm-drymart.jpg",
        unidadMedida: "UNIDADES",
        stock: 159,
        precioVenta: 4.5,
        precioMinimo: 4.3,
        categoria: "tornilleria"
    },
    {
        id: 473,
        nombre: "TRIPLAY",
        img: "https://arcosac.com/wp-content/uploads/2022/10/TABFEN001009-10-TRIPLAY-FENOLICO-BC-1.22-X-2.44-3.jpg",
        unidadMedida: "PLANCHA",
        stock: 1,
        precioVenta: 28,
        precioMinimo: 26,
        categoria: "maderas"
    },
    {
        id: 474,
        nombre: "TRIPLAY BITANGOR CONSTRUCTOR",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrHGlv7b1SZmeetsAiWkKGjcI1R6qgCzO90w&s",
        unidadMedida: "PLANCHA",
        stock: 11,
        precioVenta: 33,
        precioMinimo: 30.5,
        categoria: "maderas"
    },
    {
        id: 475,
        nombre: "TRIPLAY LUPUNA",
        img: "https://media.falabella.com/sodimacPE/2626306_14/w=800,h=800,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 97,
        precioVenta: 35,
        precioMinimo: 34,
        categoria: "maderas"
    },
    {
        id: 476,
        nombre: "TRIPLAY SAPELLY 4 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4cJl6BfLEc7EjuJGLvzL2tRLtK0xOP1cZLg&s",
        unidadMedida: "PLANCHA",
        stock: 80,
        precioVenta: 36,
        precioMinimo: 34.8,
        categoria: "maderas"
    },
    {
        id: 477,
        nombre: "TRIPLAY VENNER 3.5 MM",
        img: "https://bienvenidos.tiendada.com/api/scrooge/file/FL-4E38E9B7?v=-1",
        unidadMedida: "PLANCHA",
        stock: 106,
        precioVenta: 27.7,
        precioMinimo: 26.8,
        categoria: "maderas"
    },
    {
        id: 478,
        nombre: "TRUPAN 12 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkIwRXnk0liqy3-fJSqvVnMUgDUyrXJNNOUQ&s",
        unidadMedida: "PLANCHA",
        stock: 21,
        precioVenta: 145,
        precioMinimo: 137,
        categoria: "maderas"
    },
    {
        id: 479,
        nombre: "TRUPAN 15 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwi4QAIsYK3JYNY0V2TBBQOJ_8ydFHsAf6pQ&s",
        unidadMedida: "PLANCHA",
        stock: 22,
        precioVenta: 163,
        precioMinimo: 152,
        categoria: "maderas"
    },
        {
        id: 480,
        nombre: "TRUPAN 18 MM",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/Trupan18mm.jpg",
        unidadMedida: "PLANCHA",
        stock: 13,
        precioVenta: 195.4,
        precioMinimo: 182.5,
        categoria: "maderas"
    },
    {
        id: 481,
        nombre: "TRUPAN 2,5 MM",
        img: "https://realplaza.vtexassets.com/arquivos/ids/31579813/117674_1.jpg?v=638098872199130000",
        unidadMedida: "PLANCHA",
        stock: 10,
        precioVenta: 40,
        precioMinimo: 38,
        categoria: "maderas"
    },
    {
        id: 482,
        nombre: "TRUPAN 5,5 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfo6QJ0ROXJSbuDp_YmuAfsTtJ3DNsbLrojw&s",
        unidadMedida: "PLANCHA",
        stock: 46,
        precioVenta: 76.5,
        precioMinimo: 72.5,
        categoria: "maderas"
    },
    {
        id: 483,
        nombre: "TRUPAN 9 MM",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs621i8fwiVGhaJtU3mnVKua1BNGetEdjjRw&s",
        unidadMedida: "PLANCHA",
        stock: 42,
        precioVenta: 115,
        precioMinimo: 110,
        categoria: "maderas"
    },
    {
        id: 484,
        nombre: "TRUPAN RANURADO (CH)",
        img: "https://static.wixstatic.com/media/1ac2c7_69ac2f42f3be4901a8004b5d3a9d3b06~mv2.jpg/v1/fill/w_230,h_259,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/trupan.jpg",
        unidadMedida: "PLANCHA",
        stock: 33,
        precioVenta: 135,
        precioMinimo: 132,
        categoria: "maderas"
    },
    {
        id: 485,
        nombre: "TRUPAN RANURADO (G)",
        img: "https://promart.vteximg.com.br/arquivos/ids/530296/121294.jpg?v=637357003606500000",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 210,
        precioMinimo: 205.5,
        categoria: "maderas"
    },
    {
        id: 486,
        nombre: "TUBO OVALADO CROMADO P/CLOSET",
        img: "https://carpintec.com.pe/cdn/shop/files/Tubo_para_closet_ovalado_1024x1024.jpg?v=1746217788",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 14.3,
        precioMinimo: 11.5,
        categoria: "herrajes"
    },
    {
        id: 487,
        nombre: "TUBO REDONDO CROMADO 300 X 8 X 9CM",
        img: "https://carpintec.com.pe/cdn/shop/files/Tubo_redondo_50mm_512x512.jpg?v=1746214673",
        unidadMedida: "UNIDADES",
        stock: 36,
        precioVenta: 14.8,
        precioMinimo: 11.9,
        categoria: "herrajes"
    },
    {
        id: 488,
        nombre: "WALL PANEL LK1013",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDMOe2XGIrcdFyXHgMUvsOPqBjT_J1JNkhEg&s",
        unidadMedida: "UNIDADES",
        stock: 23,
        precioVenta: 20,
        precioMinimo: 20,
        categoria: "paneles"
    },
    {
        id: 489,
        nombre: "WALL PANEL LK1016",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvcQ7YQ3Y2qTV1z4mZ6GbHPZXnIDKQjuy8Og&s",
        unidadMedida: "UNIDADES",
        stock: 22,
        precioVenta: 20,
        precioMinimo: 20,
        categoria: "paneles"
    },
    {
        id: 490,
        nombre: "WALL PANEL LK4032",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVacrwycs6YgzMigK56Pl3yQPSUOxNH4j_mg&s",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 20,
        precioMinimo: 20,
        categoria: "paneles"
    },
    {
        id: 491,
        nombre: "WALL PANEL WP4032 BLACK",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSO00uf4_LWGgJKYo3PxW48yzrsPEcynSnxQ&s",
        unidadMedida: "UNIDADES",
        stock: 42,
        precioVenta: 20,
        precioMinimo: 20,
        categoria: "paneles"
    },
    {
        id: 492,
        nombre: "WALL PANEL WPDT-10",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSszVFfKodvyRzOBwMUAOZmMuxSeWb1wEjL8g&s",
        unidadMedida: "UNIDADES",
        stock: 42,
        precioVenta: 20,
        precioMinimo: 20,
        categoria: "paneles"
    },
    {
        id: 493,
        nombre: "WALL PANEL WPOW",
        img: "https://imcesa.com.pe/wp-content/uploads/2024/03/wall-panel-wood-en-lima-peru.webp",
        unidadMedida: "UNIDADES",
        stock: 54,
        precioVenta: 20,
        precioMinimo: 20,
        categoria: "paneles"
    },
    {
        id: 494,
        nombre: "WALL PANEL WPQ9451-01",
        img: "https://promart.vteximg.com.br/arquivos/ids/7772787-700-700/image-275189c41483413fbe6c0d08c5ffdf2e.jpg?v=638409391956770000",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 20,
        precioMinimo: 20,
        categoria: "paneles"
    },
    {
        id: 495,
        nombre: "WALL SOCKET MODELO MINI HOME LIGHT",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwfsQLNBOvnhE6sRka1Ilc78XQH33p2wbZbw&s",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 3,
        precioMinimo: 25,
        categoria: "electricidad"
    },
    {
        id: 496,
        nombre: "WALL SOCKET MODELO OVAL HOME LIGHT",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf0RP3Mu7gQxlu-HxUM1reegLx5F3EEQf-kA&s",
        unidadMedida: "UNIDADES",
        stock: 19,
        precioVenta: 3.6,
        precioMinimo: 3.5,
        categoria: "electricidad"
    },
    {
        id: 497,
        nombre: "WALL SOCKET MODELO PLANO HOME LIGHT",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPYyalOboDSAtA8Hohf1TFfz5uZIZ3gL6sXg&s",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 5,
        precioMinimo: 4.5,
        categoria: "electricidad"
    },
    {
        id: 498,
        nombre: "WINCHA CONTRA IMPACTO 5MX16MM 1400108140193",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzvx5AvkIa-jmnf9Z2llvR6orxjkDl6QdFbw&s",
        unidadMedida: "UNIDADES",
        stock: 25,
        precioVenta: 8,
        precioMinimo: 7.8,
        categoria: "herramientas"
    },
    {
        id: 499,
        nombre: "WINCHA X 3 MTS 21605",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmyhIL7KZAJEYUeRerdlqO9dd8FIKw1q4FQQ&s",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 8,
        precioMinimo: 7.5,
        categoria: "herramientas"
    },
    {
        id: 500,
        nombre: "WINCHA X 5 MTS 21606",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTanxHygNFG-20OSqlLU8K9K2-NyvlbOtQZFg&s",
        unidadMedida: "UNIDADES",
        stock: 24,
        precioVenta: 11,
        precioMinimo: 10.5,
        categoria: "herramientas"
    },
    {
        id: 501,
        nombre: "MELAMINA LINEA IMAGINA 18 MM. T. HISPANOS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm1TYmYKKzpMpCKS6jI2vX-gIl3sqCjBxBXA&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 262.2,
        precioMinimo: 255.5,
        categoria: "melamina"
    },
    {
        id: 502,
        nombre: "MELAMINA MACCHIATO FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScHh6nuimLzsNZZKsDmmCJKVij32byPzENPg&s",
        unidadMedida: "PLANCHA",
        stock: 43.5,
        precioVenta: 228,
        precioMinimo: 218,
        categoria: "melamina"
    },
    {
        id: 503,
        nombre: "MELAMINA MANZANO FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMiV542PKLpdGFR7GnCo83PsKuwWSvtLCuCg&s",
        unidadMedida: "PLANCHA",
        stock: 18,
        precioVenta: 228,
        precioMinimo: 218,
        categoria: "melamina"
    },
    {
        id: 504,
        nombre: "MELAMINA MANZANO NOVOPAN",
        img: "https://savec.pe/cdn/downloads/productos/P_1236_0.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 291,
        precioMinimo: 283.5,
        categoria: "melamina"
    },
    {
        id: 505,
        nombre: "MELAMINA MARAS VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR72G9wcNEn-DAajjUIExWY6p4GDBV4L2U8yw&s",
        unidadMedida: "PLANCHA",
        tock: 8,
        precioVenta: 248,
        precioMinimo: 242.5,
        categoria: "melamina"
    },
    {
        id: 506,
        nombre: "MELAMINA MOKA NOVOPAN",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhwIJLGLbPyVKpBdWfq5YPDW6YnIrjseB1qw&s",
        unidadMedida: "PLANCHA",
        stock: 1.5,
        precioVenta: 291,
        precioMinimo: 283.5,
        categoria: "melamina"
    },
    {
        id: 507,
        nombre: "MELAMINA NARANJA DURATEX",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/melamina-naranja-tableros-hispanos-214-x-244-18-mm-.png",
        unidadMedida: "PLANCHA",
        stock: 10,
        precioVenta: 268.5,
        precioMinimo: 261,
        categoria: "melamina"
    },
    {
        id: 508,
        nombre: "MELAMINA NEGRO DURATEX",
        img: "https://duratex.com.co/wp-content/uploads/2024/06/Negro-Diseno-679x1024.png",
        unidadMedida: "PLANCHA",
        stock: 0.5,
        precioVenta: 240,
        precioMinimo: 235,
        categoria: "melamina"
    },
    {
        id: 509,
        nombre: "MELAMINA NEGRO FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStrdntO3ZlV-5ez11SqbOYjD-wflNE2frACQ&s",
        unidadMedida: "PLANCHA",
        stock: 2.5,
        precioVenta: 226.5,
        precioMinimo: 221.5,
        categoria: "melamina"
    },
    {
        id: 510,
        nombre: "MELAMINA NEGRO PG BISON",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRzTif_C9iTsJchEyscxvzcDeNZtXj9I323Q&s",
        unidadMedida: "PLANCHA",
        stock: 13.5,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "melamina"
    },
    {
        id: 511,
        nombre: "MELAMINA NEGRO VESTO",
        img: "https://arauco.com/peru/wp-content/uploads/sites/22/2018/01/negro-01-1.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 246.3,
        precioMinimo: 241.5,
        categoria: "melamina"
    },
    {
        id: 512,
        nombre: "MELAMINA NOCCE MILANO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7Q0lOJPrsTGgvMgeP17B3FJ2pjWCWXNMcqg&s",
        unidadMedida: "PLANCHA",
        stock: 0.5,
        precioVenta: 243.5,
        precioMinimo: 238.2,
        categoria: "melamina"
    },
    {
        id: 513,
        nombre: "MELAMINA NOGAL TERRACOTA VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1sjMRlRSldAm66car-dThDAWOy-fPtTDqSw&s",
        unidadMedida: "PLANCHA",
        stock: 0.5,
        precioVenta: 248.5,
        precioMinimo: 243.5,
        categoria: "melamina"
    },
    {
        id: 514,
        nombre: "MELAMINA OLMO GRIS T. HISPANOS",
        img: "",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 282.1,
        precioMinimo: 274.8,
        categoria: "melamina"
    },
    {
        id: 515,
        nombre: "MELAMINA OLMO PARDO VESTO",
        img: "https://arcosac.com/wp-content/uploads/2022/09/HISPANOS-ENTABLADO-NATURAL-390x293.png",
        unidadMedida: "PLANCHA",
        stock: 3,
        precioVenta: 243.5,
        precioMinimo: 238.5,
        categoria: "melamina"
    },
    {
        id: 516,
        nombre: "MELAMINA ORIGEN ANDIVO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKjRpBhLHjqiCyiWpizy828RqD7bPkolW0vg&s",
        unidadMedida: "PLANCHA",
        stock: 2.5,
        precioVenta: 259,
        precioMinimo: 253.5,
        categoria: "melamina"
    },
    {
        id: 517,
        nombre: "MELAMINA PARAMO NOVOPAN",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG3bGzCv3JnhRxa16DtfFvou5yZW4BVKvHdA&s",
        unidadMedida: "PLANCHA",
        stock: 17.5,
        precioVenta: 291,
        precioMinimo: 283.5,
        categoria: "melamina"
    },
    {
        id: 518,
        nombre: "MELAMINA PIGNETTO DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnI8Ex3wEGiJAVHYh25wRtAtxBKnyckjNOTQ&s",
        unidadMedida: "PLANCHA",
        stock: 13.5,
        precioVenta: 240,
        precioMinimo: 235,
        categoria: "melamina"
    },
    {
        id: 519,
        nombre: "MELAMINA POLAR FAPLAC",
        img: "https://media.falabella.com/sodimacPE/4273257_01/w=800,h=800,fit=pad",
        unidadMedida: "PLANCHA",
        stock: 44,
        precioVenta: 230,
        precioMinimo: 225,
        categoria: "melamina"
    },
    {
        id: 519,
        nombre: "MELAMINA T. HISPANO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS91dxr6TzZld91lzm-BFn6-3wxbP_V0RD6JA&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 249,
        precioMinimo: 237.9,
        categoria: "melamina"
    },
    {
        id: 520,
        nombre: "MELAMINA ROBLE AMERICANO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF4ZoabGf5wVPo7B9nLzH3ST5DzwGuMV3aGw&s",
        unidadMedida: "PLANCHA",
        stock: 17.5,
        precioVenta: 265.5,
        precioMinimo: 260,
        categoria: "melamina"
    },
    {
        id: 521,
        nombre: "MELAMINA ROBLE CAVA VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG16vqnomIJu5FpB2ixEplUDys-n0jKn5niQ&s",
        unidadMedida: "PLANCHA",
        stock: 19.5,
        precioVenta: 265.5,
        precioMinimo: 260.5,
        categoria: "melamina"
    },
    {
        id: 522,
        nombre: "MELAMINA ROBLE MILANO MASISA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUK5mgOPFG5Gt2Nn-DTPt17RDS4N7HsPmOmg&s",
        unidadMedida: "PLANCHA",
        stock: 28.5,
        precioVenta: 256.7,
        precioMinimo: 251.3,
        categoria: "melamina"
    },
    {
        id: 523,
        nombre: "MELAMINA ROBLE MORO (WENGUE) 18 MM. MASISA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLqfLMApLknrWcwD_wZ6uQr7Egjvfd7Cqfug&s",
        unidadMedida: "PLANCHA",
        stock: 36.5,
        precioVenta: 283.8,
        precioMinimo: 278,
        categoria: "melamina"
    },
    {
        id: 524,
        nombre: "MELAMINA ROBLE RUSTICO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNoB0va2u8WQ93L57nXNXqQvqZ31Fcp9NIpQ&s",
        unidadMedida: "PLANCHA",
        stock: 24.5,
        precioVenta: 248.5,
        precioMinimo: 243.5,
        categoria: "melamina"
    },
    {
        id: 525,
        nombre: "MELAMINA ROJO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3wOywxqTptIxGTa2Tai7kymDO-OS7LkVcXQ&s",
        unidadMedida: "PLANCHA",
        stock: 19,
        precioVenta: 246.5,
        precioMinimo: 241.3,
        categoria: "melamina"
    },
    {
        id: 526,
        nombre: "MELAMINA ROSADO BB FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI1LZV2L6SEuy5t3xwIP-EwVyFPzY4Jvk73g&s",
        unidadMedida: "PLANCHA",
        stock: 40,
        precioVenta: 223.5,
        precioMinimo: 213.7,
        categoria: "melamina"
    },
    {
        id: 527,
        nombre: "MELAMINA ROSADO T. HISPANOS",
        img: "https://trimafor.pe/wp-content/uploads/2020/02/rosado-bebe01.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 274.1,
        precioMinimo: 267.1,
        categoria: "melamina"
    },
    {
        id: 528,
        nombre: "MELAMINA SAHARA MASISA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw8EhIA1z1g02mbamtvNwX2a77sEW0sWcrbQ&s",
        unidadMedida: "PLANCHA",
        stock: 11,
        precioVenta: 276,
        precioMinimo: 270,
        categoria: "melamina"
    },
    {
        id: 529,
        nombre: "MELAMINA SANTORINI 18 MM. MASISA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0irT65sY9xPt8vdqu1PC4VCVJ831HDq6_GA&s",
        unidadMedida: "PLANCHA",
        stock: 52,
        precioVenta: 284,
        precioMinimo: 279,
        categoria: "melamina"
    },
    {
        id: 530,
        nombre: "MELAMINA SAVIA MASISA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL5tjUcHP112iPrmwZRTsdToRH2d07tyZ_Yw&s",
        unidadMedida: "PLANCHA",
        stock: 5,
        precioVenta: 265,
        precioMinimo: 259.7,
        categoria: "melamina"
    },
    {
        id: 531,
        nombre: "MELAMINA SEDA NOTTE VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSteY-c82MdsVZZDRGuCtfCa3TV5cvDfTmBfA&s",
        unidadMedida: "PLANCHA",
        stock: 16.5,
        precioVenta: 266,
        precioMinimo: 260.5,
        categoria: "melamina"
    },
    {
        id: 532,
        nombre: "MELAMINA SHALE PG BISON",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStuDnIu3oUxuGZYn7aBLgJxw6piEq5m9fLuQ&s",
        unidadMedida: "PLANCHA",
        stock: 8.5,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "melamina"
    },
    {
        id: 533,
        nombre: "MELAMINA SIBERIA FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg0PKF5HjNYr5wcnooK9nn6NMRYUvewLvQGg&s",
        unidadMedida: "PLANCHA",
        stock: 33,
        precioVenta: 228,
        precioMinimo: 218,
        categoria: "melamina"
    },
    {
        id: 534,
        nombre: "MELAMINA TAUPE PG BISON",
        img: "https://trimafor.pe/wp-content/uploads/2021/08/Taupe.jpg",
        unidadMedida: "PLANCHA",
        stock: 7,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "melamina"
    },
    {
        id: 535,
        nombre: "MELAMINA TEKA ARTICO VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTOTHgOWla4KRKU1kuwnbopeWVcemjLg6s2Q&s",
        unidadMedida: "PLANCHA",
        stock: 18.5,
        precioVenta: 248.5,
        precioMinimo: 243.5,
        categoria: "melamina"
    },
    {
        id: 536,
        nombre: "MELAMINA TELLURIAN T. HISPANOS",
        img: "https://tableroshispanos.es/wp-content/uploads/2023/10/0057-Roble-Tellurian.jpg",
        unidadMedida: "PLANCHA",
        stock: 5.5,
        precioVenta: 270,
        precioMinimo: 264.5,
        categoria: "melamina"
    },
    {
        id: 537,
        nombre: "MELAMINA TOSCANA VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGFxDuQw9TS7xWrKky2t2DI-QX-8gwLqbGwQ&s",
        unidadMedida: "PLANCHA",
        stock: 16,
        precioVenta: 266,
        precioMinimo: 260,
        categoria: "melamina"
    },
    {
        id: 538,
        nombre: "MELAMINA VERDE LIMON DURATEX",
        img: "https://arcosac.com/wp-content/uploads/2022/09/UNICOLORES-VERDE-LIMON.jpg",
        unidadMedida: "PLANCHA",
        stock: 6.5,
        precioVenta: 216.5,
        precioMinimo: 207.5,
        categoria: "melamina"
    },
    {
        id: 539,
        nombre: "MELAMINA VERDE LIMON VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYA8f88Gx_YEn5IfXXC7vADmOG6RwLi6rjZA&s",
        unidadMedida: "PLANCHA",
        stock: 6,
        precioVenta: 260,
        precioMinimo: 255,
        categoria: "melamina"
    },
    {
        id: 540,
        nombre: "MELAMINA VERZASCA PG BISON",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_B4TfVQXH2faqzl39vL2ZtkF88SGJOTuhZg&s",
        unidadMedida: "PLANCHA",
        stock: 22,
        precioVenta: 226,
        precioMinimo: 221,
        categoria: "melamina"
    },
    {
        id: 541,
        nombre: "MELAMINA VIENÉS DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAweswQ_WXwFRhyfAg_CfMYGBIgJgnniN1ag&s",
        unidadMedida: "PLANCHA",
        stock: 17,
        precioVenta: 247,
        precioMinimo: 238.5,
        categoria: "melamina"
    },
    {
        id: 542,
        nombre: "MELAMINA VIENA FAPLAC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUSqM28rRJQEuKlYoVaXUXBaJlMNg39Aj92A&s",
        unidadMedida: "PLANCHA",
        stock: 21,
        precioVenta: 228,
        precioMinimo: 218,
        categoria: "melamina"
    },
    {
        id: 543,
        nombre: "MELAMINA VIOLETA T. HISPANOS",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT64REs7KirroM0jpf7T4ia-eYc7ZvUAgF5bg&s",
        unidadMedida: "PLANCHA",
        stock: 3.5,
        precioVenta: 263,
        precioMinimo: 258,
        categoria: "melamina"
    },
    {
        id: 544,
        nombre: "MELAMINA VISCAYA VESTO",
        img: "https://mx.arauco.com/medias/arauco-vizcaya1.jpg-515Wx515H?context=bWFzdGVyfGltYWdlc3wxNjYxMjd8aW1hZ2UvanBlZ3xhRE5pTDJoak1TODVNRFV4T0RRM01qazFNREEyTDJGeVlYVmpieTEyYVhwallYbGhNUzVxY0dkZk5URTFWM2cxTVRWSXxkZGI2MDUyN2M4NGQyZTgyMThhMTFkNDhhMTVjZTkyZGE1YTliZDI5NjcxZTc3YjJlOTg3MjcwNDhiMjlhYjc3",
        unidadMedida: "PLANCHA",
        stock: 23.5,
        precioVenta: 266,
        precioMinimo: 260,
        categoria: "melamina"
    },
    {
        id: 545,
        nombre: "MELAMINA WENGUE DURATEX",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0Emr5IF_WRBULm20CuT4jkBClL_gJYy_qRw&s",
        unidadMedida: "PLANCHA",
        stock: 15,
        precioVenta: 244,
        precioMinimo: 239,
        categoria: "melamina"
    },
    {
        id: 546,
        nombre: "MELAMINA WENGUE FAPLAC",
        img: "https://savec.pe/cdn/downloads/productos/P_605.jpg",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 230,
        precioMinimo: 225,
        categoria: "melamina"
    },
    {
        id: 547,
        nombre: "MELAMINA WENGUE VESTO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI0zW3rEXfuq4yVXtRnN72-jA2A-YfYqtKbw&s",
        unidadMedida: "PLANCHA",
        stock: 19,
        precioVenta: 247.5,
        precioMinimo: 242,
        categoria: "melamina"
    },
    {
        id: 548,
        nombre: "MULTIPLACA ETERNIT 4MM 122X244",
        img: "",
        unidadMedida: "UNIDADES",
        stock: 20,
        precioVenta: 36,
        precioMinimo: 35.2,
        categoria: "placas"
    },
    {
        id: 549,
        nombre: "NIVEL DE ALUMINIO 18\" 1700013104023",
        img: "https://www.ferropolis.pe/cdn/shop/products/KM-185.jpg?v=1648756290",
        unidadMedida: "UNIDADES",
        stock: 16,
        precioVenta: 16.5,
        precioMinimo: 15,
        categoria: "herramientas"
    },
    {
        id: 550,
        nombre: "ORGANIZADOR 14\" C/18 COMPART T20679",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT00RHxQbVs1pQR4TkdmRrB3NabiGHNV5ZtRg&s",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 26.3,
        precioMinimo: 25.5,
        categoria: "organización"
    },
    {
        id: 551,
        nombre: "OSB 12MM 122X244",
        img: "https://servidor02.arqmat.com.ar/2029-large_default/placa-osb-multiplac-12-mm-122-x-244-m-arqmat-concordia.jpg",
        unidadMedida: "PLANCHA",
        stock: 29,
        precioVenta: 60,
        precioMinimo: 57,
        categoria: "osb"
    },
    {
        id: 552,
        nombre: "OSB 15MM 122X244",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Dc2LOTqZ01aLYBxTkrpX04FgHBoJk6rwvQ&s",
        unidadMedida: "PLANCHA",
        stock: 30,
        precioVenta: 86,
        precioMinimo: 82.5,
        categoria: "osb"
    },
    {
        id: 553,
        nombre: "OSB 18MM 122X244",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYYpSR0I8iAkLxuScW1BJV6t89SNfte2iY-A&s",
        unidadMedida: "PLANCHA",
        stock: 0,
        precioVenta: 100,
        precioMinimo: 95,
        categoria: "osb"
    },
    {
        id: 554,
        nombre: "OSB 8MM 122X244",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW5JiIohKhUN9ExZl6Ybq6NAZ1G1EXglivfQ&s",
        unidadMedida: "PLANCHA",
        stock: 51,
        precioVenta: 50,
        precioMinimo: 48,
        categoria: "osb"
    },
    {
        id: 555,
        nombre: "PANEL LED CUADRADO 40W EMPOTRAR 60X60",
        img: "https://s3.amazonaws.com/bsalemarket/43701/product/P27913-41p27913-41.jpg",
        unidadMedida: "UNIDADES",
        stock: 20,
        precioVenta: 25,
        precioMinimo: 23.3,
        categoria: "iluminacion"
    },
    {
        id: 556,
        nombre: "PANEL MARMOL DY061 2.5MM 244X122",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4Nf0YjN09-wFjqtvJY7s6HtXgyW--uvKHlw&s",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 95,
        precioMinimo: 90,
        categoria: "panel marmol"
    },
    {
        id: 557,
        nombre: "PANEL MARMOL DY101 2.5MM 244X122",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrnurw0Wm9AtxUgJp4ZXWn8dcLcYSXS3rsPw&s",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 95,
        precioMinimo: 90,
        categoria: "panel marmol"
    },
    {
        id: 558,
        nombre: "PANEL MARMOL DY175 2.5MM 244X122",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7eTELpSpy1Zfl7KgGr_qZpME_o3DQZmQU2g&s",
        unidadMedida: "UNIDADES",
        stock: 4,
        precioVenta: 95,
        precioMinimo: 90,
        categoria: "panel marmol"
    },
    {
        id: 559,
        nombre: "PANEL MARMOL U001 2.5MM 244X122",
        img: "https://www.pisopak.com/wp-content/uploads/2024/07/BRILLANTE-230.jpg",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 92,
        precioMinimo: 90,
        categoria: "panel marmol"
    },
    {
        id: 560,
        nombre: "SERVICIO CORTE 4S",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOIBQaleS905MOhsMbrPX8ggdrsGb4QTO3dQ&s",
        unidadMedida: "UNIDADES",
        stock: 99756.5,
        precioVenta: 3,
        precioMinimo: 2.5,
        categoria: "servicios"
    },
    {
        id: 561,
        nombre: "SERVICIO DE CARGA",
        img: "https://www.rtb.com.pe/wp-content/uploads/2020/05/servicio-de-transporte-de-carga.jpg",
        unidadMedida: "UNIDADES",
        stock: 99370,
        precioVenta: 10,
        precioMinimo: 8,
        categoria: "servicios"
    },
    {
        id: 562,
        nombre: "SERVICIO DE CANTO DELGADO",
        img: "https://dojiw2m9tvv09.cloudfront.net/105613/product/F_haya-vcat-delga8790.jpg?68&time=1763921044",
        unidadMedida: "METROS",
        stock: 462238,
        precioVenta: 0.6,
        precioMinimo: 0.4,
        categoria: "servicios"
    },
    {
        id: 563,
        nombre: "SERVICIO DE CANTO DELGADO DOBLE ANCHO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkcqd4sMi38Gbjx8hvf5XDED2Me2M2zdbkKA&s",
        unidadMedida: "UNIDADES",
        stock: 49998,
        precioVenta: 1.2,
        precioMinimo: 1,
        categoria: "servicios"
    },
    {
        id: 564,
        nombre: "SERVICIO DE CANTO GRUESO",
        img: "https://cantisa.es/wp-content/uploads/2023/09/e_c3-acabado-c.grueso-1024x976-1.jpg",
        unidadMedida: "METROS",
        stock: 488924,
        precioVenta: 2,
        precioMinimo: 1.5,
        categoria: "servicios"
    },
    {
        id: 565,
        nombre: "SERVICIO DE CORTE",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz2v2EJwWQFVujwNH7D7bEqjj5wnPxJO8BiQ&s",
        unidadMedida: "UNIDADES",
        stock: 9994653,
        precioVenta: 2,
        precioMinimo: 1,
        categoria: "servicios"
    },
    {
        id: 566,
        nombre: "SERVICIO DE HUECO PARA BISAGRA",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2sw-LWTP-td_bbeV_XWJyVavXmO5H_gFmlw&s",
        unidadMedida: "UNIDADES",
        stock: 7608,
        precioVenta: 2,
        precioMinimo: 1.5,
        categoria: "servicios"
    },
    {
        id: 567,
        nombre: "SERVICIO DE RANURA",
        img: "https://icofesa.com/sistema/fotos/Servicio%20Ranurado.jpg",
        unidadMedida: "UNIDADES",
        stock: 79,
        precioVenta: 2,
        precioMinimo: 1.5,
        categoria: "servicios"
    },
    {
        id: 568,
        nombre: "SERVICIO DE RANURA PARA CAJON PEQUEÑO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTbYyvENLNbl2WAbovfMwaSlwSaZSbBC7fLQ&s",
        unidadMedida: "UNIDADES",
        stock: 9943,
        precioVenta: 2.5,
        precioMinimo: 2,
        categoria: "servicios"
    },
    {
        id: 569,
        nombre: "SERVICIO DE RANURA PARA D2S",
        img: "https://promart.vteximg.com.br/arquivos/ids/8520475-700-700/97197_20.jpg?v=638708300432700000",
        unidadMedida: "UNIDADES",
        stock: 992,
        precioVenta: 2,
        precioMinimo: 2,
        categoria: "servicios"
    },
    {
        id: 570,
        nombre: "SERVICIO DE RANURA PARA D52",
        img: "https://carpintec.com.pe/cdn/shop/files/Sistema_D52_Ducasse_700x700.jpg?v=1746454288",
        unidadMedida: "UNIDADES",
        stock: 10000,
        precioVenta: 2,
        precioMinimo: 2,
        categoria: "servicios"
    },
    {
        id: 571,
        nombre: "SERVICIO DE RANURA PARA ESPEJO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2pPSKcR0tWA7ngRd9Bfy1iBK7UIk-eHuKUg&s",
        unidadMedida: "UNIDADES",
        stock: 9949,
        precioVenta: 1,
        precioMinimo: 1,
        categoria: "servicios"
    },
    {
        id: 572,
        nombre: "SERVICIO DE RUTEADO",
        img: "https://edimca.com.ec/wp/wp-content/uploads/2025/01/Diseno-sin-titulo-78-1024x643.png",
        unidadMedida: "UNIDADES",
        stock: 100000,
        precioVenta: 5,
        precioMinimo: 2,
        categoria: "servicios"
    },
    {
        id: 573,
        nombre: "SET 12 PZAS LLAVES MIXTAS MM 140249",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCh-eLYrW-ZdXMLsHW51RjEP49foJ_GbULmw&s",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 31.5,
        precioMinimo: 26,
        categoria: "herramientas"
    },
    {
        id: 574,
        nombre: "SET PUNTA P/DESAR. X 5PZ PHl - LARGO 1\" 12140",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgslA-YjCC6vgsXXH5vePV3gDouE4b4rlPqg&s",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 8,
        precioMinimo: 7,
        categoria: "herramientas"
    },
    {
        id: 575,
        nombre: "SET PUNTA P/DESAR. X 5PZ PHl - LARGO 2\" 12146",
        img: "https://www.aibitech.com/10911-medium_default/punta-para-desarmador-combinadas-largo-1-5-piezas-p5-15-17780-truper.jpg",
        unidadMedida: "UNIDADES",
        stock: 9,
        precioVenta: 8.5,
        precioMinimo: 7.5,
        categoria: "herramientas"
    },
    {
        id: 576,
        nombre: "SET PUNTA P/DESAR. X 5PZ PH2 - LARGO 1\" 12141",
        img: "https://cdn.ardiles.pe/productos/ml/set-punta-p-desar-x-5pz-ph1-largo-2-12146-trup-0100203200459-9-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 12,
        precioVenta: 7.8,
        precioMinimo: 6.8,
        categoria: "herramientas"
    },
    {
        id: 577,
        nombre: "SET PUNTA P/DESAR. X 5PZ PH2 - LARGO 2\" 12147",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmEC-7R8lguloXsX2W-4q8vMZikbNXpeXmsQ&s",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 10.5,
        precioMinimo: 8.5,
        categoria: "herramientas"
    },
    {
        id: 578,
        nombre: "SET SIERRA P/CALAR TIPO T MAD X5PZ D-34883",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3lssAhnZCLvtUKwxdSTAP5xC-HSnv59qaRg&s",
        unidadMedida: "UNIDADES",
        stock: 14,
        precioVenta: 12.6,
        precioMinimo: 12,
        categoria: "herramientas"
    },
    {
        id: 579,
        nombre: "SET SIERRA P/CALAR TIPO T METAL X2P B-01339",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFbZ4xpJyQMNVtnAiZ5ZzrQl9YvI_3MuQBoA&s",
        unidadMedida: "UNIDADES",
        stock: 3,
        precioVenta: 14.5,
        precioMinimo: 14.5,
        categoria: "herramientas"
    },
    {
        id: 580,
        nombre: "SF 1408 SISTEMA CORREDIZO FORTTE - SIMPLE",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk3zcBjm_3mnywHiPBm5DxBXlB2KvHa13Ivw&s",
        unidadMedida: "UNIDADES",
        stock: 38,
        precioVenta: 12.1,
        precioMinimo: 10.2,
        categoria: "sistemas corredizos"
    },
    {
        id: 581,
        nombre: "SF 188 SISTEMA CORREDIZO FORTTE - DOBLE",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQWO5VdsjAOQxgvLdCb70QxJZ-bVfrpb3QWg&s",
        unidadMedida: "UNIDADES",
        stock: 39,
        precioVenta: 18.3,
        precioMinimo: 15.4,
        categoria: "sistemas corredizos"
    },
    {
        id: 582,
        nombre: "SF 199-1SISTEMA CORREDIZO FORTTE",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwKp93MIrLbaYRU5Xl-81pz-CZUdxcrppoHw&s",
        unidadMedida: "UNIDADES",
        stock: 32,
        precioVenta: 19.7,
        precioMinimo: 16.6,
        categoria: "sistemas corredizos"
    },
    {
        id: 583,
        nombre: "SF 2S SISTEMA CORREDIZO",
        img: "https://promart.vteximg.com.br/arquivos/ids/530181/18996.jpg?v=637356996301970000",
        unidadMedida: "UNIDADES",
        stock: 55,
        precioVenta: 10,
        precioMinimo: 8.4,
        categoria: "sistemas corredizos"
    },
    {
        id: 584,
        nombre: "SIERRA CIRCULAR 1400W CS18538",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJX8gmvVh5MAkb-VuLge7TopofafMo3Uu8tQ&s",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 277.5,
        precioMinimo: 268.5,
        categoria: "herramientas electricas"
    },
    {
        id: 585,
        nombre: "SILICONA MULTIUSOS 1000 BLANCO 22SML",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDjX6Vdm0XWa3-GrfA6Oq7GNBifbmED0IEHA&s",
        unidadMedida: "UNIDADES",
        stock: 7,
        precioVenta: 8,
        precioMinimo: 7.5,
        categoria: "selladores"
    },
    {
        id: 586,
        nombre: "SILICONA MULTIUSOS 1000 NEGRO 225ML 20105002841",
        img: "https://isperu.pe/wp-content/uploads/2023/09/Silicona-Antihongos-1000-Multiuso.webp",
        unidadMedida: "UNIDADES",
        stock: 5,
        precioVenta: 8,
        precioMinimo: 7.5,
        categoria: "selladores"
    },
    {
        id: 587,
        nombre: "SILICONA MULTIUSOS 1000 TRANSP 225ML",
        img: "https://media.falabella.com/falabellaPE/116552564_01/w=1500,h=1500,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 8,
        precioMinimo: 7.5,
        categoria: "selladores"
    },
    {
        id: 588,
        nombre: "SILICONA P/BAÑO-COCINA TRANP 225ML",
        img: "https://media.falabella.com/sodimacPE/3730255_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 11,
        precioVenta: 9,
        precioMinimo: 8.5,
        categoria: "selladores"
    },
    {
        id: 589,
        nombre: "SISTEMA PUSH OPEN EXTERIOR BLANCO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5T9kRrfAEY8QH63E6tQ_8PMbbJNKEP_KNWw&s",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 2.2,
        precioMinimo: 1.8,
        categoria: "sistemas"
    },
    {
        id: 590,
        nombre: "SISTEMA PUSH OPEN EXTERIOR GRIS",
        img: "https://www.tymforest.com/imagesv2/tymforest/trim:white/600/a05767a0-369f-47a6-ad8f-96ed99f767b2/SAM1029992_.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 2.2,
        precioMinimo: 1.8,
        categoria: "sistemas"
    },
    {
        id: 591,
        nombre: "SOPORTE PARA VIDRIO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTjHqNp5zM0icK1qtLGcxADzQv_sGtMJt4UA&s",
        unidadMedida: "UNIDADES",
        stock: 581,
        precioVenta: 0.5,
        precioMinimo: 0.3,
        categoria: "soportes"
    },
    {
        id: 592,
        nombre: "SOPORTE PVC DOBLE BLANCO",
        img: "https://carpintec.com.pe/cdn/shop/files/Soporte_angular_doble_blanco_512x512.jpg?v=1717104510",
        unidadMedida: "UNIDADES",
        stock: 15,
        precioVenta: 0.5,
        precioMinimo: 0.4,
        categoria: "soportes"
    },
    {
        id: 593,
        nombre: "SOPORTE PVC SIMPLE BLANCO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKgJ_alQS8YaaRXXh8cPzFc-EOBg-mLMGkAg&s",
        unidadMedida: "UNIDADES",
        stock: 139,
        precioVenta: 0.4,
        precioMinimo: 0.3,
        categoria: "soportes"
    },
    {
        id: 594,
        nombre: "STOVOLT ZINC. MEO. 4X20 MM.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaomQoN0ecxGlOrcTLxeEE6BgycmmIWPa0mg&s",
        unidadMedida: "UNIDADES",
        stock: 666,
        precioVenta: 0.08,
        precioMinimo: 0.07,
        categoria: "tornillos"
    },
    {
        id: 595,
        nombre: "STOVOLT ZINC. MED. 4X2S MM.",
        img: "https://promart.vteximg.com.br/arquivos/ids/425270-380-380/16535.jpg?v=637231956102900000",
        unidadMedida: "UNIDADES",
        stock: 764,
        precioVenta: 0.09,
        precioMinimo: 0.08,
        categoria: "tornillos"
    },
    {
        id: 596,
        nombre: "STOVOLT ZINC. MEO. 4X30 MM.",
        img: "https://carpintec.com.pe/cdn/shop/files/Tornillo_stovebolt_30mm_1200x1200_crop_center.jpg?v=1745619438",
        unidadMedida: "UNIDADES",
        stock: 668,
        precioVenta: 0.08,
        precioMinimo: 0.07,
        categoria: "tornillos"
    },
    {
        id: 597,
        nombre: "STOVOLT ZINC. MED. 4X3S MM.",
        img: "https://icofesa.com/sistema/fotos/2producto17968.jpg",
        unidadMedida: "UNIDADES",
        stock: 960,
        precioVenta: 0.09,
        precioMinimo: 0.08,
        categoria: "tornillos"
    },
    {
        id: 598,
        nombre: "STOVOLT ZINC. MED. 4X40 MM.",
        img: "https://carpintec.com.pe/cdn/shop/files/Tornillo_stovebolt_40mm_700x700.jpg?v=1745619588",
        unidadMedida: "UNIDADES",
        stock: 737,
        precioVenta: 0.09,
        precioMinimo: 0.08,
        categoria: "tornillos"
    },
    {
        id: 599,
        nombre: "STOVOLT ZINC. MED. 4XSO MM.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeLC-sJr6GvSlEEe7dxc1Ho_fUgoEQy_oxLg&s",
        unidadMedida: "UNIDADES",
        stock: 930,
        precioVenta: 0.1,
        precioMinimo: 0.09,
        categoria: "tornillos"
    },
    {
        id: 600,
        nombre: "SUPER GLUE INSTANTANEO 1.5GR KNAUFF",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9aJ5KZUtkA2fUrN80rycnlOFLr5Xhbd1Gnw&s",
        unidadMedida: "UNIDADES",
        stock: 108,
        precioVenta: 1.4,
        precioMinimo: 1.2,
        categoria: "adhesivos"
    },
    {
        id: 601,
        nombre: "TALADRO IMPACTO INALAM. 20V CIRLl2028",
        img: "https://uyustools.com.pe/wp-content/uploads/2024/01/UY-ITL02-204-scaled.jpg",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 315,
        precioMinimo: 300,
        categoria: "herramientas electricas"
    },
    {
        id: 602,
        nombre: "TALADRO PERC. INALAM. 1/2\" 20V CIDLl20668 INGCO",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8zLrIAP7BkBqhW1VrvFMtYZx-9HVrZrOmnA&s",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 325,
        precioMinimo: 300,
        categoria: "herramientas electricas"
    },
    {
        id: 603,
        nombre: "TALADRO PERC. INALAM. 3/8\" 20V C/B CIDLl2014S2",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToFzaxnC2i99QF8tJG4n4KYBhfPRcOjjxFZA&s",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 300,
        precioMinimo: 288.8,
        categoria: "herramientas electricas"
    },
    {
        id: 604,
        nombre: "TALADRO PERCUTOR 850W ID8S08 INGCO",
        img: "https://cdn.ardiles.pe/productos/ml/taladro-percutor-850w-id8508-ingco-1830103183006-4-1.jpg",
        unidadMedida: "UNIDADES",
        stock: 2,
        precioVenta: 150,
        precioMinimo: 145,
        categoria: "herramientas electricas"
    },
    {
        id: 605,
        nombre: "TAPATORNILLO BLANCO",
        img: "https://carpintec.com.pe/cdn/shop/files/Tapa_tornillo_blanco_1024x1024.jpg?v=1717539422",
        unidadMedida: "UNIDADES",
        stock: 14410,
        precioVenta: 0.05,
        precioMinimo: 0.05,
        categoria: "tornillos"
    },
    {
        id: 606,
        nombre: "TAPATORNI LLO MADERADO",
        img: "https://savec.pe/cdn/downloads/productos/P_501_0.jpg",
        unidadMedida: "UNIDADES",
        stock: 119822,
        precioVenta: 0.05,
        precioMinimo: 0.05,
        categoria: "tornillos"
    },
    {
        id: 607,
        nombre: "TAPATORNILLO UNICOLORES",
        img: "https://savec.pe/cdn/downloads/productos/P_500_0.jpg",
        unidadMedida: "UNIDADES",
        stock: 99935,
        precioVenta: 0.05,
        precioMinimo: 0.05,
        categoria: "tornillos"
    },
    {
        id: 608,
        nombre: "TARUGO AZUL DE PLASTICO 3/4\"",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2UCLLlRBhxjWTN2YYmmRSXZwoRV-NjK3qFQ&s",
        unidadMedida: "UNIDADES",
        stock: 988,
        precioVenta: 0.1,
        precioMinimo: 0.08,
        categoria: "tarugos"
    },
    {
        id: 609,
        nombre: "TARUGO GRIS DE PLASTICO 1/2\"",
        img: "https://dojiw2m9tvv09.cloudfront.net/43701/product/16755-p6400.jpg",
        unidadMedida: "UNIDADES",
        stock: 1000,
        precioVenta: 0.15,
        precioMinimo: 0.1,
        categoria: "tarugos"
    },
    {
        id: 610,
        nombre: "TARUGO MADERA 1/2 (4X70)",
        img: "https://carpintec.com.pe/cdn/shop/files/Tarugo_de_madera_12mm_700x700.jpg?v=1744752948",
        unidadMedida: "UNIDADES",
        stock: 3985,
        precioVenta: 0.1,
        precioMinimo: 0.1,
        categoria: "tarugos"
    },
    {
        id: 611,
        nombre: "TARUGO MADERA 3/8",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXJISxFNh5RwLQeJJ3sRu4kA3ALQoIRDoeBw&s",
        unidadMedida: "UNIDADES",
        stock: 2090,
        precioVenta: 0.1,
        precioMinimo: 0.1,
        categoria: "tarugos"
    },
    {
        id: 612,
        nombre: "TARUGO NARANJA DE PLASTICO 3/8\"",
        img: "https://promart.vteximg.com.br/arquivos/ids/494441-700-700/16759.jpg?v=637316566075530000",
        unidadMedida: "UNIDADES",
        stock: 2849,
        precioVenta: 0.1,
        precioMinimo: 0.08,
        categoria: "tarugos"
    },
    {
        id: 613,
        nombre: "TARUGO ROJO DE PLASTICO 3/16\"",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR174YUY_RkFNGyIh7wQLSMWLPT14Oo7eyyEA&s",
        unidadMedida: "UNIDADES",
        stock: 996,
        precioVenta: 0.08,
        precioMinimo: 0.05,
        categoria: "tarugos"
    },
    {
        id: 614,
        nombre: "TARUGO VERDE DE PLASTICO 1/4\"",
        img: "https://promart.vteximg.com.br/arquivos/ids/425706-700-700/16752.jpg?v=637231968134730000",
        unidadMedida: "UNIDADES",
        stock: 3441,
        precioVenta: 0.1,
        precioMinimo: 0.08,
        categoria: "tarugos"
    },
    {
        id: 615,
        nombre: "TIRADOR ALUMINIO NOGAL RECTO 6.4",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_de_manija_recto_liviano_acero_inoxidable_96mm_1024x1024.jpg?v=1734646335",
        unidadMedida: "UNIDADES",
        stock: 6,
        precioVenta: 4.2,
        precioMinimo: 3.4,
        categoria: "tiradores"
    },
    {
        id: 616,
        nombre: "TIRADOR BARRA LIVIANA 12.8 CM.",
        img: "https://media.falabella.com/sodimacPE/2132303_01/w=800,h=800,fit=pad",
        unidadMedida: "UNIDADES",
        stock: 858,
        precioVenta: 2.1,
        precioMinimo: 1.7,
        categoria: "tiradores"
    },
    {
        id: 617,
        nombre: "TIRADOR BARRA LIVIANA 9.6 CM",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_de_manija_recto_liviano_acero_inoxidable_160mm_1200x1200.jpg?v=1734646303",
        unidadMedida: "UNIDADES",
        stock: 437,
        precioVenta: 1.8,
        precioMinimo: 1.5,
        categoria: "tiradores"
    },
    {
        id: 618,
        nombre: "TIRADOR BARRA PESADO 12.8 CM",
        img: "https://arcosac.com/wp-content/uploads/2024/01/FERTIR002010-TIRADOR-ALUMINIO-CROMO-96MM-DM-1-390x293.png",
        unidadMedida: "UNIDADES",
        stock: 13,
        precioVenta: 4.1,
        precioMinimo: 3.4,
        categoria: "tiradores"
    },
    {
        id: 619,
        nombre: "TIRADOR BARRA PESADO 16.0 CM",
        img: "https://carpintec.com.pe/cdn/shop/files/Tirador_recto_modelo_63_acero_inoxidable_160x14mm_700x700.jpg?v=1734645216",
        unidadMedida: "UNIDADES",
        stock: 0,
        precioVenta: 5.3,
        precioMinimo: 4.4,
        categoria: "tiradores"
    }
];
// Función para ordenar productos alfabéticamente al inicio
function ordenarProductosAlfabeticamente() {
    productos.sort((a, b) => a.nombre.localeCompare(b.nombre));
}

// Llamar a la función para ordenar los productos
ordenarProductosAlfabeticamente();

const estado = {
    productos: productos,
    productosFiltrados: [],
    favoritos: JSON.parse(localStorage.getItem('favoritos')) || [],
    recientes: JSON.parse(localStorage.getItem('recientes')) || [],
    terminoBusqueda: '',
    categoriaActiva: 'todos',
    marcaActiva: 'todas',
    ordenamiento: 'destacados',
    paginaActual: 1,
    productosPorPagina: 8
};

// Mapeo de categorías para compatibilidad - AMPLIADO
const mapeoCategorias = {
    'todos': 'todos',
    'wall panel': 'paneles',
    'panel muro': 'paneles', 
    'melamina vesto': 'melamina',
    'melamina hispano': 'melamina',
    'durolac': 'melamina',
    'accesorios': 'accesorios',
    'herramientas': 'herramientas',
    'materiales especiales': 'materiales',
    
    // Más categorías para coincidir con tus productos
    'lubricantes': 'lubricantes',
    'bisagras': 'bisagras',
    'electricidad': 'electricidad',
    'maderas': 'maderas',
    'canto': 'canto',
    'cerraduras': 'cerraduras',
    'chapas': 'chapas',
    'cintas': 'cintas',
    'clavos': 'clavos',
    'adhesivos': 'adhesivos',
    'correderas': 'correderas',
    'iluminacion': 'iluminacion',
    'ferreteria': 'ferreteria',
    'seguridad': 'seguridad',
    'herrajes': 'herrajes',
    'abrasivos': 'abrasivos',
    'tornilleria': 'tornilleria',
    'selladores': 'selladores',
    'servicios': 'servicios',
    'organizacion': 'organizacion',
    'construccion': 'construccion',
    'osb': 'osb',
    'sistemas': 'sistemas',
    'soportes': 'soportes',
    'tarugos': 'tarugos',
    'tiradores': 'tiradores',
    'pinturas': 'pinturas'
};

// Mapeo de marcas para compatibilidad
const mapeoMarcas = {
    'vesto': 'VESTO',
    'hispano': 'HISPANO', 
    'durolac': 'DUROLAC',
    'polomite': 'POLOMITE',
    'gris basalto': 'GRIS BASALTO',
    'espatuario': 'ESPATUARIO'
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log("Tienda cargada - Inicializando...");
    
    inicializarEventos();
    inicializarCategorias();
    aplicarFiltrosYOrdenamiento();
    actualizarRecientes();
    
    // Debug inicial
    console.log("Productos totales:", productos.length);
    console.log("Categoría activa inicial:", estado.categoriaActiva);
});

// Configurar event listeners
function inicializarEventos() {
    // Búsqueda
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', realizarBusqueda);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') realizarBusqueda();
        });
    }

    // Filtros
    const ordenarSelect = document.getElementById('ordenar');
    const marcaSelect = document.getElementById('marca');
    
    if (ordenarSelect) {
        ordenarSelect.addEventListener('change', function(e) {
            estado.ordenamiento = e.target.value;
            aplicarFiltrosYOrdenamiento();
        });
    }

    if (marcaSelect) {
        marcaSelect.addEventListener('change', function(e) {
            estado.marcaActiva = e.target.value;
            aplicarFiltrosYOrdenamiento();
        });
    }

    // Favoritos
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-favorito')) {
            toggleFavorito(e.target);
        }
    });

    // Detalles de producto
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-detalles')) {
            const productoCard = e.target.closest('.producto-card');
            const productoId = parseInt(productoCard.dataset.id);
            verDetalles(productoId);
        }
    });
}

// INICIALIZAR CATEGORÍAS
function inicializarCategorias() {
    const categoriasList = document.querySelector('.categorias-list');
    if (!categoriasList) return;
    
    const categoriasItems = categoriasList.querySelectorAll('li');
    
    categoriasItems.forEach(item => {
        const nuevoItem = item.cloneNode(true);
        item.parentNode.replaceChild(nuevoItem, item);
        
        nuevoItem.addEventListener('click', function() {
            const categoria = this.textContent.trim().toLowerCase();
            filtrarPorCategoria(categoria);
        });
        
        nuevoItem.style.cursor = 'pointer';
    });
}

// Filtrado por categoría
function filtrarPorCategoria(categoria) {
    // Actualizar UI de categorías
    document.querySelectorAll('.categorias-list li').forEach(item => {
        item.classList.remove('active');
    });
    
    // Activar la categoría seleccionada
    const categoriasItems = document.querySelectorAll('.categorias-list li');
    
    categoriasItems.forEach(item => {
        const textoItem = item.textContent.trim().toLowerCase();
        if (textoItem === categoria) {
            item.classList.add('active');
        }
    });

    // Actualizar estado
    estado.categoriaActiva = categoria;
    estado.paginaActual = 1;
    
    // Aplicar filtros
    aplicarFiltrosYOrdenamiento();
}

// Búsqueda de productos
function realizarBusqueda() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        estado.terminoBusqueda = searchInput.value.toLowerCase().trim();
        estado.paginaActual = 1;
        aplicarFiltrosYOrdenamiento();
    }
}

// Aplicar todos los filtros y ordenamiento
function aplicarFiltrosYOrdenamiento() {
    let productosFiltrados = [...estado.productos];

    // 1. Filtro por búsqueda
    if (estado.terminoBusqueda) {
        productosFiltrados = productosFiltrados.filter(producto =>
            producto.nombre.toLowerCase().includes(estado.terminoBusqueda)
        );
    }

    // 2. Filtro por categoría
    if (estado.categoriaActiva !== 'todos') {
        const categoriaKey = mapeoCategorias[estado.categoriaActiva];
        
        if (categoriaKey && categoriaKey !== 'todos') {
            productosFiltrados = productosFiltrados.filter(producto =>
                producto.categoria === categoriaKey
            );
        }
    }

    // 3. Filtro por marca
    if (estado.marcaActiva !== 'todas') {
        const marcaKey = mapeoMarcas[estado.marcaActiva];
        if (marcaKey) {
            productosFiltrados = productosFiltrados.filter(producto =>
                producto.nombre.toLowerCase().includes(marcaKey.toLowerCase())
            );
        }
    }

    // 4. Ordenamiento
    switch (estado.ordenamiento) {
        case 'precio-bajo':
            productosFiltrados.sort((a, b) => a.precioVenta - b.precioVenta);
            break;
        case 'precio-alto':
            productosFiltrados.sort((a, b) => b.precioVenta - a.precioVenta);
            break;
        case 'nombre':
            productosFiltrados.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        case 'destacados':
        default:
            productosFiltrados.sort((a, b) => b.stock - a.stock);
            break;
    }

    estado.productosFiltrados = productosFiltrados;
    renderizarProductos();
}

// Renderizar productos en el grid
function renderizarProductos() {
    const grid = document.querySelector('.productos-grid');
    if (!grid) return;

    const inicio = (estado.paginaActual - 1) * estado.productosPorPagina;
    const fin = inicio + estado.productosPorPagina;
    const productosPagina = estado.productosFiltrados.slice(inicio, fin);

    grid.innerHTML = '';

    if (productosPagina.length === 0) {
        grid.innerHTML = `
            <div class="no-resultados">
                <p>No se encontraron productos que coincidan con tu búsqueda.</p>
                <p>Intenta con otra categoría o término de búsqueda.</p>
            </div>
        `;
    } else {
        productosPagina.forEach(producto => {
            const productoHTML = crearProductoHTML(producto);
            grid.innerHTML += productoHTML;
        });
    }

    actualizarPaginacion();
    actualizarContador();
}

// Crear HTML de producto
function crearProductoHTML(producto) {
    const esFavorito = estado.favoritos.includes(producto.id);
    
    // Determinar badges
    let badge = '';
    if (producto.stock > 50) {
        badge = '<div class="producto-badge destacado">Popular</div>';
    } else if (producto.precioVenta > producto.precioMinimo) {
        badge = '<div class="producto-badge oferta">Oferta</div>';
    } else if (producto.stock < 5) {
        badge = '<div class="producto-badge nuevo">Últimas</div>';
    }

    const precioHTML = producto.precioMinimo && producto.precioVenta > producto.precioMinimo ? 
        `<div class="producto-precio">
            <span class="precio-anterior">S/ ${producto.precioVenta.toFixed(2)}</span>
            <span class="precio-actual">S/ ${producto.precioMinimo.toFixed(2)}</span>
            <span class="precio-descuento">-${Math.round((1 - producto.precioMinimo/producto.precioVenta) * 100)}%</span>
        </div>` :
        `<div class="producto-precio">
            <span class="precio-simple">S/ ${producto.precioVenta.toFixed(2)}</span>
        </div>`;

    const stockText = producto.stock > 0 ? 
        `<span class="stock-disponible">En stock: ${producto.stock} ${producto.unidadMedida.toLowerCase()}</span>` : 
        '<span class="stock-agotado">Agotado</span>';

    const categoriaDisplay = obtenerCategoriaDisplay(producto.categoria);
    
    return `
        <div class="producto-card" data-id="${producto.id}" data-categoria="${producto.categoria}">
            <div class="producto-img">
                ${badge}
                <div class="img-container">
                    <img src="${producto.img}" alt="${producto.nombre}" class="img-real">
                </div>
            </div>
            <div class="producto-info">
                <div class="producto-categoria">${categoriaDisplay}</div>
                <h3 class="producto-nombre" title="${producto.nombre}">${producto.nombre.substring(0, 50)}${producto.nombre.length > 50 ? '...' : ''}</h3>
                <div class="producto-detalles">
                    <span class="unidad">${producto.unidadMedida}</span>
                    <span class="separador">•</span>
                    <span class="categoria-badge">${categoriaDisplay}</span>
                </div>
                ${precioHTML}
                <div class="producto-stock ${producto.stock === 0 ? 'sin-stock' : ''}">${stockText}</div>
                <div class="producto-actions">
                    <button class="btn-detalles">Ver Detalles</button>
                    <button class="btn-favorito ${esFavorito ? 'activo' : ''}" title="${esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
                        ${esFavorito ? '❤' : '♡'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Funciones auxiliares
function obtenerCategoriaDisplay(categoria) {
    const categoriasMap = {
        'accesorios': 'ACCESORIOS',
        'lubricantes': 'LUBRICANTES',
        'herramientas': 'HERRAMIENTAS',
        'bisagras': 'BISAGRAS',
        'electricidad': 'ELECTRICIDAD',
        'materiales': 'MATERIALES',
        'canto': 'CANTO',
        'cerraduras': 'CERRADURAS',
        'chapas': 'CHAPAS',
        'cintas': 'CINTAS',
        'clavos': 'CLAVOS',
        'adhesivos': 'ADHESIVOS',
        'correderas': 'CORREDERAS',
        'iluminacion': 'ILUMINACIÓN',
        'ferreteria': 'FERRETERÍA',
        'seguridad': 'SEGURIDAD',
        'herrajes': 'HERRAJES',
        'abrasivos': 'ABRASIVOS',
        'maderas': 'MADERAS',
        'tornilleria': 'TORNILLERÍA',
        'selladores': 'SELLADORES',
        'paneles': 'PANELES',
        'melamina': 'MELAMINA',
        'servicios': 'SERVICIOS',
        'organizacion': 'ORGANIZACIÓN',
        'construccion': 'CONSTRUCCIÓN',
        'pinturas': 'PINTURAS',
        'osb': 'OSB',
        'sistemas': 'SISTEMAS',
        'soportes': 'SOPORTES',
        'tarugos': 'TARUGOS',
        'tiradores': 'TIRADORES'
    };
    return categoriasMap[categoria] || categoria.toUpperCase();
}

// Paginación
function cambiarPagina(pagina) {
    const totalPaginas = Math.ceil(estado.productosFiltrados.length / estado.productosPorPagina);
    
    if (pagina >= 1 && pagina <= totalPaginas) {
        estado.paginaActual = pagina;
        renderizarProductos();
        
        const tiendaContent = document.querySelector('.tienda-content');
        if (tiendaContent) {
            tiendaContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

function actualizarPaginacion() {
    const totalPaginas = Math.ceil(estado.productosFiltrados.length / estado.productosPorPagina);
    const paginationContainer = document.querySelector('.pagination');
    
    if (!paginationContainer || totalPaginas <= 1) {
        if (paginationContainer) paginationContainer.innerHTML = '';
        return;
    }
    
    paginationContainer.innerHTML = '';
    
    const btnAnterior = document.createElement('button');
    btnAnterior.className = 'pagination-btn';
    btnAnterior.innerHTML = '← Anterior';
    btnAnterior.disabled = estado.paginaActual === 1;
    btnAnterior.addEventListener('click', () => cambiarPagina(estado.paginaActual - 1));
    paginationContainer.appendChild(btnAnterior);
    
    const maxPaginasVisibles = 5;
    let inicio = Math.max(1, estado.paginaActual - Math.floor(maxPaginasVisibles / 2));
    let fin = Math.min(totalPaginas, inicio + maxPaginasVisibles - 1);
    
    if (fin - inicio + 1 < maxPaginasVisibles) {
        inicio = Math.max(1, fin - maxPaginasVisibles + 1);
    }
    
    for (let i = inicio; i <= fin; i++) {
        const btn = document.createElement('button');
        btn.className = `pagination-btn ${i === estado.paginaActual ? 'active' : ''}`;
        btn.textContent = i;
        btn.addEventListener('click', () => cambiarPagina(i));
        paginationContainer.appendChild(btn);
    }
    
    const btnSiguiente = document.createElement('button');
    btnSiguiente.className = 'pagination-btn';
    btnSiguiente.innerHTML = 'Siguiente →';
    btnSiguiente.disabled = estado.paginaActual === totalPaginas;
    btnSiguiente.addEventListener('click', () => cambiarPagina(estado.paginaActual + 1));
    paginationContainer.appendChild(btnSiguiente);
}

function actualizarContador() {
    const contador = document.querySelector('.productos-contador');
    if (contador) {
        const total = estado.productosFiltrados.length;
        const inicio = (estado.paginaActual - 1) * estado.productosPorPagina + 1;
        const fin = Math.min(estado.paginaActual * estado.productosPorPagina, total);
        
        contador.textContent = `Mostrando ${inicio}-${fin} de ${total} productos`;
    }
}

// Favoritos
function toggleFavorito(boton) {
    const productoCard = boton.closest('.producto-card');
    const productoId = parseInt(productoCard.dataset.id);
    
    const index = estado.favoritos.indexOf(productoId);
    if (index > -1) {
        estado.favoritos.splice(index, 1);
        boton.textContent = '♡';
        boton.classList.remove('activo');
    } else {
        estado.favoritos.push(productoId);
        boton.textContent = '❤';
        boton.classList.add('activo');
    }
    
    localStorage.setItem('favoritos', JSON.stringify(estado.favoritos));
}

// Productos recientemente vistos
function agregarReciente(productoId) {
    const index = estado.recientes.indexOf(productoId);
    if (index > -1) {
        estado.recientes.splice(index, 1);
    }
    
    estado.recientes.unshift(productoId);
    
    if (estado.recientes.length > 4) {
        estado.recientes.pop();
    }
    
    localStorage.setItem('recientes', JSON.stringify(estado.recientes));
    actualizarRecientes();
}

function actualizarRecientes() {
    const recientesList = document.querySelector('.recientes-list');
    if (!recientesList) return;
    
    recientesList.innerHTML = '';
    
    estado.recientes.forEach(productoId => {
        const producto = estado.productos.find(p => p.id === productoId);
        if (producto) {
            const li = document.createElement('li');
            li.textContent = producto.nombre.substring(0, 30) + '...';
            li.style.cursor = 'pointer';
            li.title = producto.nombre;
            li.addEventListener('click', () => {
                verDetalles(productoId);
            });
            recientesList.appendChild(li);
        }
    });
}
// CSS adicional
const cssExtra = `
    .categorias-list li {
        cursor: pointer;
        transition: all 0.3s ease;
        padding: 10px 15px;
        border-radius: 8px;
        margin-bottom: 8px;
        border-left: 3px solid transparent;
        font-weight: 500;
    }
    
    .categorias-list li:hover {
        background-color: #f0f7ff;
        transform: translateX(5px);
        border-left-color: #3498db;
    }
    
    .categorias-list li.active {
        background-color: #3498db;
        color: white;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
        border-left-color: #2980b9;
    }
    
    .categorias-list li.active:hover {
        background-color: #2980b9;
    }
    
    .btn-favorito.activo {
        background-color: #e74c3c !important;
        color: white !important;
        transform: scale(1.1);
    }
    
    .no-resultados {
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
        color: #7f8c8d;
        background: #f8f9fa;
        border-radius: 10px;
        margin: 20px 0;
    }
    
    .no-resultados p {
        font-size: 18px;
        margin: 10px 0;
    }
    
    .producto-stock.sin-stock {
        color: #e74c3c;
        font-weight: bold;
        background: #ffeaea;
        padding: 4px 8px;
        border-radius: 4px;
        display: inline-block;
    }
    
    .stock-disponible {
        color: #27ae60;
        background: #eafaf1;
        padding: 4px 8px;
        border-radius: 4px;
        display: inline-block;
    }
    
    .producto-badge {
        position: absolute;
        top: 10px;
        left: 10px;
        padding: 4px 10px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: bold;
        z-index: 2;
    }
    
    .producto-badge.destacado {
        background: #e74c3c;
        color: white;
    }
    
    .producto-badge.oferta {
        background: #f39c12;
        color: white;
    }
    
    .producto-badge.nuevo {
        background: #2ecc71;
        color: white;
    }
    
    .precio-anterior {
        text-decoration: line-through;
        color: #95a5a6;
        font-size: 14px;
        margin-right: 8px;
    }
    
    .precio-actual {
        color: #e74c3c;
        font-size: 20px;
        font-weight: bold;
    }
    
    .precio-descuento {
        background: #e74c3c;
        color: white;
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 12px;
        margin-left: 8px;
    }
    
    .img-container {
        width: 100%;
        height: 200px;
        overflow: hidden;
        border-radius: 8px;
        background: #f8f9fa;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .img-real {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        transition: transform 0.3s ease;
    }
    
    .producto-card:hover .img-real {
        transform: scale(1.05);
    }
    
    .pagination {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-top: 30px;
        flex-wrap: wrap;
    }
    
    .pagination-btn {
        padding: 8px 16px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.3s;
        font-weight: 500;
    }
    
    .pagination-btn:hover:not(:disabled) {
        background: #3498db;
        color: white;
        border-color: #3498db;
    }
    
    .pagination-btn.active {
        background: #3498db;
        color: white;
        border-color: #3498db;
        font-weight: bold;
    }
    
    .pagination-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
    
    .productos-contador {
        text-align: center;
        color: #7f8c8d;
        margin-top: 15px;
        font-size: 14px;
    }
`;

// Agregar CSS extra al documento
const style = document.createElement('style');
style.textContent = cssExtra;
document.head.appendChild(style);

// Exportar funciones para uso global
window.filtrarPorCategoria = filtrarPorCategoria;