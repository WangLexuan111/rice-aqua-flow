window.REPORT_DATA = {
  "meta": {
    "engine": "rice-aqua-flow",
    "version": "1.0.0",
    "generatedOn": "2026-12-19",
    "datasetId": "rice-aqua-flow-demo-2026.12",
    "datasetVersion": "1.0.0",
    "datasetStatus": "illustrative_demonstration",
    "iterations": 5000,
    "seed": 20261219,
    "currency": "none"
  },
  "study": {
    "title": "稻鱼模式与稻螺模式的物质流和能量流比较",
    "functionalUnit": "1 hm²（公顷）稻田 · 一个稻作季 · 农场门",
    "boundary": "统计进入农场生产台账的外部物料与能量，以及离开农场门的稻谷、秸秆和水产品。未带出田块的秸秆和自产米糠作为内部循环流单列，不重复计入外部投入。",
    "allocation": "基准核算不进行产品间分配；按公顷结果为主。稻谷吨强度以带出农场的稻谷为分母，不含秸秆、鱼或螺。",
    "interpretationLimits": [
      "表观养分盈余不是实测径流、淋溶、挥发或温室气体排放。",
      "内部循环率是干物质通过量比例，不是生态服务价值评分。",
      "EROI 的区间来自参数筛查，不是农场总体统计置信区间。",
      "本示范集不能替代当地实测，也不能支持模式优劣的政策结论。"
    ],
    "methodReferences": [
      {
        "id": "IPCC2006",
        "citation": "IPCC. 2006 IPCC Guidelines for National Greenhouse Gas Inventories, Volume 4: Agriculture, Forestry and Other Land Use.",
        "use": "提醒农业氮平衡与排放核算需要土壤、气候和管理活动数据；本项目不据此直接计算排放。"
      },
      {
        "id": "FAO2022",
        "citation": "FAO. 2022. The State of World Fisheries and Aquaculture 2022: Towards Blue Transformation. Rome, FAO.",
        "use": "水产食品系统投入产出与可持续性评价需同时报告产量、资源投入和系统边界。"
      },
      {
        "id": "Pretty2014",
        "citation": "Pretty, J. & Bharucha, Z. P. 2014. Sustainable intensification in agricultural systems. Annals of Botany 114(8): 1571–1596.",
        "use": "支持同时考察产量、资源效率和系统权衡，而不以单一指标排序。"
      }
    ],
    "simulationMethod": "独立截断正态乘子（0.5–1.6），仅用于逐行筛查",
    "energyRules": {
      "include_labor": true,
      "include_machinery_services": true,
      "include_solar_radiation": false,
      "output_includes_internal_recycling": true,
      "note": "输出生物质能包括带出产品与内部回收的秸秆/米糠。未把太阳辐射放入投入分母，因此 EROI 是“已计外部投入的能值回报”，不是热力学效率。"
    }
  },
  "dataset": {
    "meta": {
      "dataset_id": "rice-aqua-flow-demo-2026.12",
      "version": "1.0.0",
      "dataset_status": "illustrative_demonstration",
      "title": "稻鱼与稻螺共作物质流—能量流示范数据集",
      "created": "2026-12-19",
      "provenance": "为展示可复现工作流而构造的双模式教学示范数据；量级参考常见稻渔共作管理范围，但全部条目均标记为 assumption，不是某一试验站的实测记录。",
      "reuse_rule": "只能用于工作流演示、代码测试与教学。不得据此对真实农场、区域、政策或环境影响作统计外推。"
    },
    "statusCounts": {
      "measured": 0,
      "reported": 0,
      "assumption": 33
    }
  },
  "modes": [
    {
      "id": "rice_fish",
      "name": "稻鱼模式",
      "summary": {
        "exportedRiceKg": 6200,
        "aquaticYieldKg": 760,
        "exportedFreshMassKg": 10020,
        "exportedDryMatterKg": 8130.6,
        "externalInputDryMatterKg": 1595.7,
        "recycledDryMatterKg": 3707,
        "circularityPct": 69.90778282761613,
        "totalInputEnergyMj": 27731.3,
        "exportedEnergyMj": 143454.412,
        "recycledEnergyMj": 63737.74,
        "totalOutputEnergyMj": 207192.152,
        "eroi": 7.471418649684653,
        "energyPerTonneRiceMj": 4472.790322580645,
        "exportedRiceEnergyMj": 94216.44,
        "recycledEnergySharePct": 30.762622707833064,
        "aquaticEnergySharePct": 2.3480194365663043
      },
      "nutrients": {
        "N": {
          "input": 127.1712,
          "export": 81.0913,
          "recycle": 28.5835,
          "surplus": 46.079899999999995,
          "nuePct": 63.76545947510128
        },
        "P2O5": {
          "input": 61.0818,
          "export": 29.026200000000003,
          "recycle": 16.497799999999998,
          "surplus": 32.0556,
          "nuePct": 47.52021060283096
        },
        "K2O": {
          "input": 58.035,
          "export": 68.41120000000001,
          "recycle": 70.972,
          "surplus": -10.376200000000011,
          "nuePct": 117.87921082105628
        }
      },
      "energyInputBreakdown": [
        {
          "key": "feed",
          "label": "饲料",
          "value": 11880,
          "sharePct": 42.839679351490915
        },
        {
          "key": "fertilizer",
          "label": "肥料",
          "value": 9510,
          "sharePct": 34.29337968288541
        },
        {
          "key": "fuel",
          "label": "燃油",
          "value": 2601.5,
          "sharePct": 9.381096450581113
        },
        {
          "key": "labor",
          "label": "人工",
          "value": 1724.8,
          "sharePct": 6.2196867799201625
        },
        {
          "key": "machinery",
          "label": "机械与服务",
          "value": 650,
          "sharePct": 2.3439218500394863
        },
        {
          "key": "electricity",
          "label": "电力",
          "value": 576,
          "sharePct": 2.077075362496529
        },
        {
          "key": "aquatic_stock",
          "label": "水产种苗",
          "value": 540,
          "sharePct": 1.9472581523404962
        },
        {
          "key": "rice_material",
          "label": "稻作材料",
          "value": 225,
          "sharePct": 0.8113575634752068
        },
        {
          "key": "water",
          "label": "灌溉水",
          "value": 24,
          "sharePct": 0.08654480677068872
        }
      ],
      "dryMatterInputBreakdown": [
        {
          "key": "fertilizer",
          "label": "肥料",
          "value": 930,
          "sharePct": 3.353611262364188
        },
        {
          "key": "feed",
          "label": "饲料",
          "value": 648,
          "sharePct": 2.336709782808595
        },
        {
          "key": "rice_material",
          "label": "稻作材料",
          "value": 13.2,
          "sharePct": 0.047599643723878794
        },
        {
          "key": "aquatic_stock",
          "label": "水产种苗",
          "value": 4.5,
          "sharePct": 0.016227151269504133
        }
      ],
      "energyOutputBreakdown": [
        {
          "key": "exported_rice",
          "label": "带出稻谷",
          "value": 94216.44,
          "sharePct": 45.47297718110481
        },
        {
          "key": "straw_return",
          "label": "秸秆还田",
          "value": 54233.74,
          "sharePct": 26.17557637993933
        },
        {
          "key": "exported_straw",
          "label": "带出稻草",
          "value": 44373.06,
          "sharePct": 21.416380674495816
        },
        {
          "key": "bran_recycle",
          "label": "米糠循环",
          "value": 9504,
          "sharePct": 4.587046327893733
        },
        {
          "key": "aquatic_product",
          "label": "水产品",
          "value": 4864.912,
          "sharePct": 2.3480194365663043
        }
      ],
      "rows": {
        "inputs": [
          {
            "mode": "rice_fish",
            "item_id": "rf_seed",
            "item": "水稻种子",
            "category": "rice_material",
            "quantity": 15,
            "unit": "kg",
            "dm_fraction": 0.88,
            "n_pct_dm": 1.1,
            "p2o5_pct_dm": 0.4,
            "k2o_pct_dm": 0.5,
            "energy_mj_per_unit": 15,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：稻种含水率与单位质量能值",
            "_row": 2,
            "scale": 1,
            "dryMatter": 13.2,
            "energy": 225
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_fry",
            "item": "鱼苗",
            "category": "aquatic_stock",
            "quantity": 18,
            "unit": "kg",
            "dm_fraction": 0.25,
            "n_pct_dm": 2.8,
            "p2o5_pct_dm": 1,
            "k2o_pct_dm": 0.2,
            "energy_mj_per_unit": 30,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：鱼苗鲜重与培育能值",
            "_row": 3,
            "scale": 1,
            "dryMatter": 4.5,
            "energy": 540
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_feed",
            "item": "配方鱼饲料",
            "category": "feed",
            "quantity": 720,
            "unit": "kg",
            "dm_fraction": 0.9,
            "n_pct_dm": 5,
            "p2o5_pct_dm": 1.8,
            "k2o_pct_dm": 1,
            "energy_mj_per_unit": 16.5,
            "uncertainty_pct": 0.12,
            "data_status": "assumption",
            "note": "教学参数：不含自产米糠补饲部分",
            "_row": 4,
            "scale": 1,
            "dryMatter": 648,
            "energy": 11880
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_compost",
            "item": "商品有机肥",
            "category": "fertilizer",
            "quantity": 1200,
            "unit": "kg",
            "dm_fraction": 0.45,
            "n_pct_dm": 1.5,
            "p2o5_pct_dm": 0.8,
            "k2o_pct_dm": 1.2,
            "energy_mj_per_unit": 0.8,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：商品有机肥干基养分",
            "_row": 5,
            "scale": 1,
            "dryMatter": 540,
            "energy": 960
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_urea",
            "item": "尿素",
            "category": "fertilizer",
            "quantity": 90,
            "unit": "kg",
            "dm_fraction": 1,
            "n_pct_dm": 46,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 35,
            "uncertainty_pct": 0.08,
            "data_status": "assumption",
            "note": "教学参数：氮按纯养分计",
            "_row": 6,
            "scale": 1,
            "dryMatter": 90,
            "energy": 3150
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_compound",
            "item": "复合肥",
            "category": "fertilizer",
            "quantity": 300,
            "unit": "kg",
            "dm_fraction": 1,
            "n_pct_dm": 15,
            "p2o5_pct_dm": 15,
            "k2o_pct_dm": 15,
            "energy_mj_per_unit": 18,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：等比例复合肥",
            "_row": 7,
            "scale": 1,
            "dryMatter": 300,
            "energy": 5400
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_water",
            "item": "灌溉水",
            "category": "water",
            "quantity": 12000,
            "unit": "m3",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 0.002,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：仅供水微量能值；泵电单列",
            "_row": 8,
            "scale": 1,
            "dryMatter": 0,
            "energy": 24
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_elec",
            "item": "泵灌与增氧用电",
            "category": "electricity",
            "quantity": 160,
            "unit": "kWh",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 3.6,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：电力按直接能值计",
            "_row": 9,
            "scale": 1,
            "dryMatter": 0,
            "energy": 576
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_diesel",
            "item": "农机柴油",
            "category": "fuel",
            "quantity": 55,
            "unit": "L",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 47.3,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：柴油低位热值",
            "_row": 10,
            "scale": 1,
            "dryMatter": 0,
            "energy": 2601.5
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_labor",
            "item": "人工",
            "category": "labor",
            "quantity": 110,
            "unit": "person_day",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 15.68,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：每工日折 8 h 体力能",
            "_row": 11,
            "scale": 1,
            "dryMatter": 0,
            "energy": 1724.8
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_service",
            "item": "机械与服务",
            "category": "machinery",
            "quantity": 1,
            "unit": "ha_service",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 650,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：整地、插秧与收获服务能值",
            "_row": 12,
            "scale": 1,
            "dryMatter": 0,
            "energy": 650
          }
        ],
        "outputs": [
          {
            "mode": "rice_fish",
            "item_id": "rf_rice_out",
            "item": "带出农场稻谷",
            "category": "exported_rice",
            "quantity": 6200,
            "unit": "kg",
            "dm_fraction": 0.86,
            "n_pct_dm": 1.1,
            "p2o5_pct_dm": 0.4,
            "k2o_pct_dm": 0.3,
            "energy_mj_per_kg_dm": 17.67,
            "uncertainty_pct": 0.08,
            "data_status": "assumption",
            "note": "教学参数：与 600 kg 自产米糠合计 6800 kg 稻谷当量",
            "_row": 2,
            "scale": 1,
            "dryMatter": 5332,
            "energy": 94216.44
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_straw_out",
            "item": "带出农场稻草",
            "category": "exported_straw",
            "quantity": 3060,
            "unit": "kg",
            "dm_fraction": 0.85,
            "n_pct_dm": 0.65,
            "p2o5_pct_dm": 0.22,
            "k2o_pct_dm": 2,
            "energy_mj_per_kg_dm": 17.06,
            "uncertainty_pct": 0.12,
            "data_status": "assumption",
            "note": "教学参数：总稻草 6800 kg 的 45%",
            "_row": 3,
            "scale": 1,
            "dryMatter": 2601,
            "energy": 44373.06
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_fish_out",
            "item": "成鱼",
            "category": "aquatic_product",
            "quantity": 760,
            "unit": "kg",
            "dm_fraction": 0.26,
            "n_pct_dm": 2.8,
            "p2o5_pct_dm": 1,
            "k2o_pct_dm": 0.2,
            "energy_mj_per_kg_dm": 24.62,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：鲜重、可食/整鱼口径一致",
            "_row": 4,
            "scale": 1,
            "dryMatter": 197.6,
            "energy": 4864.912
          }
        ],
        "recycling": [
          {
            "mode": "rice_fish",
            "item_id": "rf_straw_return",
            "item": "秸秆还田",
            "category": "straw_return",
            "gross_fresh_kg": 3740,
            "dm_fraction": 0.85,
            "recovery_fraction": 1,
            "n_pct_dm": 0.65,
            "p2o5_pct_dm": 0.22,
            "k2o_pct_dm": 2,
            "energy_mj_per_kg_dm": 17.06,
            "uncertainty_pct": 0.12,
            "data_status": "assumption",
            "note": "教学参数：总稻草的 55% 留在本田块",
            "_row": 2,
            "scale": 1,
            "recoveredDryMatter": 3179,
            "energy": 54233.74
          },
          {
            "mode": "rice_fish",
            "item_id": "rf_bran_recycle",
            "item": "自产米糠饲用",
            "category": "bran_recycle",
            "gross_fresh_kg": 600,
            "dm_fraction": 0.88,
            "recovery_fraction": 1,
            "n_pct_dm": 1.5,
            "p2o5_pct_dm": 1.8,
            "k2o_pct_dm": 1.4,
            "energy_mj_per_kg_dm": 18,
            "uncertainty_pct": 0.12,
            "data_status": "assumption",
            "note": "教学参数：自产稻谷加工米糠；已从带出稻谷中扣除",
            "_row": 3,
            "scale": 1,
            "recoveredDryMatter": 528,
            "energy": 9504
          }
        ]
      },
      "uncertainty": {
        "eroi": {
          "low": 6.393757273625809,
          "median": 7.4780653105436805,
          "high": 8.757304983757935
        },
        "energyPerTonneRiceMj": {
          "low": 3972.4314234337,
          "median": 4467.423934014734,
          "high": 4982.621553857784
        },
        "circularityPct": {
          "low": 64.12197974596563,
          "median": 69.88069421480365,
          "high": 74.75675009509274
        },
        "nSurplusKg": {
          "low": 28.9754934800242,
          "median": 45.98062552442714,
          "high": 63.30525809823345
        },
        "nUseEfficiencyPct": {
          "low": 53.92359662829685,
          "median": 63.77930690396468,
          "high": 75.18028536655544
        },
        "p2o5SurplusKg": {
          "low": 21.712537149248632,
          "median": 31.972141594797478,
          "high": 42.085719641124776
        },
        "k2oSurplusKg": {
          "low": -26.25328943207184,
          "median": -10.462523739151784,
          "high": 4.563625498815066
        }
      },
      "sensitivity": [
        {
          "id": "rf_rice_out",
          "label": "带出农场稻谷",
          "table": "outputs",
          "category": "exported_rice",
          "low": 6.79192335014947,
          "high": 8.150913949219834,
          "swing": 1.3589905990703643
        },
        {
          "id": "rf_feed",
          "label": "配方鱼饲料",
          "table": "inputs",
          "category": "feed",
          "low": 6.881791193497922,
          "high": 8.171551983214554,
          "swing": 1.2897607897166319
        },
        {
          "id": "rf_straw_return",
          "label": "秸秆还田",
          "table": "recycling",
          "category": "straw_return",
          "low": 7.080281270622005,
          "high": 7.8625560287473,
          "swing": 0.7822747581252951
        },
        {
          "id": "rf_straw_out",
          "label": "带出农场稻草",
          "table": "outputs",
          "category": "exported_straw",
          "low": 7.151397157724305,
          "high": 7.791440141645,
          "swing": 0.6400429839206954
        },
        {
          "id": "rf_compound",
          "label": "复合肥",
          "table": "inputs",
          "category": "fertilizer",
          "low": 7.191350338235345,
          "high": 7.774185574437269,
          "swing": 0.582835236201924
        },
        {
          "id": "rf_urea",
          "label": "尿素",
          "table": "inputs",
          "category": "fertilizer",
          "low": 7.305453276119219,
          "high": 7.645100124348279,
          "swing": 0.33964684822905955
        },
        {
          "id": "rf_diesel",
          "label": "农机柴油",
          "table": "inputs",
          "category": "fuel",
          "low": 7.3338201022242995,
          "high": 7.614279225313292,
          "swing": 0.2804591230889928
        },
        {
          "id": "rf_labor",
          "label": "人工",
          "table": "inputs",
          "category": "labor",
          "low": 7.379620789948519,
          "high": 7.565529092240876,
          "swing": 0.1859083022923569
        },
        {
          "id": "rf_bran_recycle",
          "label": "自产米糠饲用",
          "table": "recycling",
          "category": "bran_recycle",
          "low": 7.4028751627222675,
          "high": 7.539962136647038,
          "swing": 0.1370869739247702
        },
        {
          "id": "rf_compost",
          "label": "商品有机肥",
          "table": "inputs",
          "category": "fertilizer",
          "low": 7.420045338480767,
          "high": 7.523508295417821,
          "swing": 0.10346295693705443
        }
      ]
    },
    {
      "id": "rice_snail",
      "name": "稻螺模式",
      "summary": {
        "exportedRiceKg": 6100,
        "aquaticYieldKg": 1450,
        "exportedFreshMassKg": 10950,
        "exportedDryMatterKg": 8455,
        "externalInputDryMatterKg": 1712.8,
        "recycledDryMatterKg": 3506,
        "circularityPct": 67.18019468076952,
        "totalInputEnergyMj": 21236.4,
        "exportedEnergyMj": 149337.22,
        "recycledEnergyMj": 60391.399999999994,
        "totalOutputEnergyMj": 209728.62,
        "eroi": 9.875902695372096,
        "energyPerTonneRiceMj": 3481.3770491803284,
        "exportedRiceEnergyMj": 92696.82,
        "recycledEnergySharePct": 28.79502091798439,
        "aquaticEnergySharePct": 3.498330366165572
      },
      "nutrients": {
        "N": {
          "input": 95.9652,
          "export": 86.38,
          "recycle": 28.025,
          "surplus": 9.5852,
          "nuePct": 90.0117959426959
        },
        "P2O5": {
          "input": 50.8534,
          "export": 31.17,
          "recycle": 17.445999999999998,
          "surplus": 19.6834,
          "nuePct": 61.29383679360673
        },
        "K2O": {
          "input": 51.4264,
          "export": 74.176,
          "recycle": 66.42399999999999,
          "surplus": -22.7496,
          "nuePct": 144.23720112626978
        }
      },
      "energyInputBreakdown": [
        {
          "key": "fertilizer",
          "label": "肥料",
          "value": 8425,
          "sharePct": 39.67244919101166
        },
        {
          "key": "feed",
          "label": "饲料",
          "value": 6000,
          "sharePct": 28.253376278465275
        },
        {
          "key": "fuel",
          "label": "燃油",
          "value": 2270.3999999999996,
          "sharePct": 10.691077583771257
        },
        {
          "key": "labor",
          "label": "人工",
          "value": 1568,
          "sharePct": 7.383549000772259
        },
        {
          "key": "aquatic_stock",
          "label": "水产种苗",
          "value": 1400,
          "sharePct": 6.592454464975231
        },
        {
          "key": "machinery",
          "label": "机械与服务",
          "value": 620,
          "sharePct": 2.919515548774745
        },
        {
          "key": "electricity",
          "label": "电力",
          "value": 468,
          "sharePct": 2.2037633497202913
        },
        {
          "key": "soil_amendment",
          "label": "土壤调理剂",
          "value": 240,
          "sharePct": 1.130135051138611
        },
        {
          "key": "rice_material",
          "label": "稻作材料",
          "value": 225,
          "sharePct": 1.0595016104424477
        },
        {
          "key": "water",
          "label": "灌溉水",
          "value": 20,
          "sharePct": 0.09417792092821758
        }
      ],
      "dryMatterInputBreakdown": [
        {
          "key": "fertilizer",
          "label": "肥料",
          "value": 965,
          "sharePct": 4.544084684786498
        },
        {
          "key": "feed",
          "label": "饲料",
          "value": 422.4,
          "sharePct": 1.989037690003955
        },
        {
          "key": "soil_amendment",
          "label": "土壤调理剂",
          "value": 235.2,
          "sharePct": 1.1075323501158387
        },
        {
          "key": "aquatic_stock",
          "label": "水产种苗",
          "value": 77,
          "sharePct": 0.36258499557363766
        },
        {
          "key": "rice_material",
          "label": "稻作材料",
          "value": 13.2,
          "sharePct": 0.062157427812623595
        }
      ],
      "energyOutputBreakdown": [
        {
          "key": "exported_rice",
          "label": "带出稻谷",
          "value": 92696.82,
          "sharePct": 44.198459895459195
        },
        {
          "key": "exported_straw",
          "label": "带出稻草",
          "value": 49303.399999999994,
          "sharePct": 23.508188820390842
        },
        {
          "key": "straw_return",
          "label": "秸秆还田",
          "value": 49303.399999999994,
          "sharePct": 23.508188820390842
        },
        {
          "key": "bran_recycle",
          "label": "米糠循环",
          "value": 11088,
          "sharePct": 5.286832097593548
        },
        {
          "key": "aquatic_product",
          "label": "水产品",
          "value": 7337,
          "sharePct": 3.498330366165572
        }
      ],
      "rows": {
        "inputs": [
          {
            "mode": "rice_snail",
            "item_id": "rs_seed",
            "item": "水稻种子",
            "category": "rice_material",
            "quantity": 15,
            "unit": "kg",
            "dm_fraction": 0.88,
            "n_pct_dm": 1.1,
            "p2o5_pct_dm": 0.4,
            "k2o_pct_dm": 0.5,
            "energy_mj_per_unit": 15,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：稻种含水率与单位质量能值",
            "_row": 13,
            "scale": 1,
            "dryMatter": 13.2,
            "energy": 225
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_snail_seed",
            "item": "种螺",
            "category": "aquatic_stock",
            "quantity": 350,
            "unit": "kg",
            "dm_fraction": 0.22,
            "n_pct_dm": 3,
            "p2o5_pct_dm": 1.1,
            "k2o_pct_dm": 0.2,
            "energy_mj_per_unit": 4,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：种螺鲜重与扩繁能值",
            "_row": 14,
            "scale": 1,
            "dryMatter": 77,
            "energy": 1400
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_feed",
            "item": "补充饲料",
            "category": "feed",
            "quantity": 480,
            "unit": "kg",
            "dm_fraction": 0.88,
            "n_pct_dm": 2.5,
            "p2o5_pct_dm": 1.4,
            "k2o_pct_dm": 1.1,
            "energy_mj_per_unit": 12.5,
            "uncertainty_pct": 0.12,
            "data_status": "assumption",
            "note": "教学参数：不含自产米糠部分",
            "_row": 15,
            "scale": 1,
            "dryMatter": 422.4,
            "energy": 6000
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_compost",
            "item": "商品有机肥",
            "category": "fertilizer",
            "quantity": 1400,
            "unit": "kg",
            "dm_fraction": 0.45,
            "n_pct_dm": 1.5,
            "p2o5_pct_dm": 0.8,
            "k2o_pct_dm": 1.2,
            "energy_mj_per_unit": 0.8,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：商品有机肥干基养分",
            "_row": 16,
            "scale": 1,
            "dryMatter": 630,
            "energy": 1120
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_urea",
            "item": "尿素",
            "category": "fertilizer",
            "quantity": 75,
            "unit": "kg",
            "dm_fraction": 1,
            "n_pct_dm": 46,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 35,
            "uncertainty_pct": 0.08,
            "data_status": "assumption",
            "note": "教学参数：氮按纯养分计",
            "_row": 17,
            "scale": 1,
            "dryMatter": 75,
            "energy": 2625
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_compound",
            "item": "复合肥",
            "category": "fertilizer",
            "quantity": 260,
            "unit": "kg",
            "dm_fraction": 1,
            "n_pct_dm": 15,
            "p2o5_pct_dm": 15,
            "k2o_pct_dm": 15,
            "energy_mj_per_unit": 18,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：等比例复合肥",
            "_row": 18,
            "scale": 1,
            "dryMatter": 260,
            "energy": 4680
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_shell",
            "item": "贝壳粉",
            "category": "soil_amendment",
            "quantity": 240,
            "unit": "kg",
            "dm_fraction": 0.98,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 1,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：钙质调理材料；未参与 NPK 平衡",
            "_row": 19,
            "scale": 1,
            "dryMatter": 235.2,
            "energy": 240
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_water",
            "item": "灌溉水",
            "category": "water",
            "quantity": 10000,
            "unit": "m3",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 0.002,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：仅供水微量能值；泵电单列",
            "_row": 20,
            "scale": 1,
            "dryMatter": 0,
            "energy": 20
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_elec",
            "item": "泵灌与增氧用电",
            "category": "electricity",
            "quantity": 130,
            "unit": "kWh",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 3.6,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：电力按直接能值计",
            "_row": 21,
            "scale": 1,
            "dryMatter": 0,
            "energy": 468
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_diesel",
            "item": "农机柴油",
            "category": "fuel",
            "quantity": 48,
            "unit": "L",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 47.3,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：柴油低位热值",
            "_row": 22,
            "scale": 1,
            "dryMatter": 0,
            "energy": 2270.3999999999996
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_labor",
            "item": "人工",
            "category": "labor",
            "quantity": 100,
            "unit": "person_day",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 15.68,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：每工日折 8 h 体力能",
            "_row": 23,
            "scale": 1,
            "dryMatter": 0,
            "energy": 1568
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_service",
            "item": "机械与服务",
            "category": "machinery",
            "quantity": 1,
            "unit": "ha_service",
            "dm_fraction": 0,
            "n_pct_dm": 0,
            "p2o5_pct_dm": 0,
            "k2o_pct_dm": 0,
            "energy_mj_per_unit": 620,
            "uncertainty_pct": 0.15,
            "data_status": "assumption",
            "note": "教学参数：整地、插秧与收获服务能值",
            "_row": 24,
            "scale": 1,
            "dryMatter": 0,
            "energy": 620
          }
        ],
        "outputs": [
          {
            "mode": "rice_snail",
            "item_id": "rs_rice_out",
            "item": "带出农场稻谷",
            "category": "exported_rice",
            "quantity": 6100,
            "unit": "kg",
            "dm_fraction": 0.86,
            "n_pct_dm": 1.1,
            "p2o5_pct_dm": 0.4,
            "k2o_pct_dm": 0.3,
            "energy_mj_per_kg_dm": 17.67,
            "uncertainty_pct": 0.08,
            "data_status": "assumption",
            "note": "教学参数：与 700 kg 自产米糠合计 6800 kg 稻谷当量",
            "_row": 5,
            "scale": 1,
            "dryMatter": 5246,
            "energy": 92696.82
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_straw_out",
            "item": "带出农场稻草",
            "category": "exported_straw",
            "quantity": 3400,
            "unit": "kg",
            "dm_fraction": 0.85,
            "n_pct_dm": 0.65,
            "p2o5_pct_dm": 0.22,
            "k2o_pct_dm": 2,
            "energy_mj_per_kg_dm": 17.06,
            "uncertainty_pct": 0.12,
            "data_status": "assumption",
            "note": "教学参数：总稻草 6800 kg 的 50%",
            "_row": 6,
            "scale": 1,
            "dryMatter": 2890,
            "energy": 49303.399999999994
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_snail_out",
            "item": "成螺",
            "category": "aquatic_product",
            "quantity": 1450,
            "unit": "kg",
            "dm_fraction": 0.22,
            "n_pct_dm": 3.1,
            "p2o5_pct_dm": 1.2,
            "k2o_pct_dm": 0.2,
            "energy_mj_per_kg_dm": 23,
            "uncertainty_pct": 0.1,
            "data_status": "assumption",
            "note": "教学参数：鲜重、可食/整螺口径一致",
            "_row": 7,
            "scale": 1,
            "dryMatter": 319,
            "energy": 7337
          }
        ],
        "recycling": [
          {
            "mode": "rice_snail",
            "item_id": "rs_straw_return",
            "item": "秸秆还田",
            "category": "straw_return",
            "gross_fresh_kg": 3400,
            "dm_fraction": 0.85,
            "recovery_fraction": 1,
            "n_pct_dm": 0.65,
            "p2o5_pct_dm": 0.22,
            "k2o_pct_dm": 2,
            "energy_mj_per_kg_dm": 17.06,
            "uncertainty_pct": 0.12,
            "data_status": "assumption",
            "note": "教学参数：总稻草的 50% 留在本田块",
            "_row": 4,
            "scale": 1,
            "recoveredDryMatter": 2890,
            "energy": 49303.399999999994
          },
          {
            "mode": "rice_snail",
            "item_id": "rs_bran_recycle",
            "item": "自产米糠饲用",
            "category": "bran_recycle",
            "gross_fresh_kg": 700,
            "dm_fraction": 0.88,
            "recovery_fraction": 1,
            "n_pct_dm": 1.5,
            "p2o5_pct_dm": 1.8,
            "k2o_pct_dm": 1.4,
            "energy_mj_per_kg_dm": 18,
            "uncertainty_pct": 0.12,
            "data_status": "assumption",
            "note": "教学参数：自产稻谷加工米糠；已从带出稻谷中扣除",
            "_row": 5,
            "scale": 1,
            "recoveredDryMatter": 616,
            "energy": 11088
          }
        ]
      },
      "uncertainty": {
        "eroi": {
          "low": 8.572867610994905,
          "median": 9.891744781212537,
          "high": 11.361259803069915
        },
        "energyPerTonneRiceMj": {
          "low": 3163.7043472032465,
          "median": 3480.303911082068,
          "high": 3808.1601672129736
        },
        "circularityPct": {
          "low": 61.40149083791086,
          "median": 67.25453138593788,
          "high": 72.14066404432604
        },
        "nSurplusKg": {
          "low": -5.104376236441711,
          "median": 9.448776124555742,
          "high": 23.82087017880959
        },
        "nUseEfficiencyPct": {
          "low": 76.86620153664612,
          "median": 90.09142009377243,
          "high": 105.83474235214402
        },
        "p2o5SurplusKg": {
          "low": 10.8275108650528,
          "median": 19.59087120162114,
          "high": 28.275073708678985
        },
        "k2oSurplusKg": {
          "low": -38.435880963189895,
          "median": -22.832025977715727,
          "high": -6.957709167422736
        }
      },
      "sensitivity": [
        {
          "id": "rs_rice_out",
          "label": "带出农场稻谷",
          "table": "outputs",
          "category": "exported_rice",
          "low": 9.002903316946375,
          "high": 10.748902073797819,
          "swing": 1.745998756851444
        },
        {
          "id": "rs_feed",
          "label": "补充饲料",
          "table": "inputs",
          "category": "feed",
          "low": 9.347694817350376,
          "high": 10.46738036773073,
          "swing": 1.1196855503803533
        },
        {
          "id": "rs_straw_out",
          "label": "带出农场稻草",
          "table": "outputs",
          "category": "exported_straw",
          "low": 9.411573524702868,
          "high": 10.340231866041323,
          "swing": 0.9286583413384548
        },
        {
          "id": "rs_straw_return",
          "label": "秸秆还田",
          "table": "recycling",
          "category": "straw_return",
          "low": 9.411573524702868,
          "high": 10.340231866041323,
          "swing": 0.9286583413384548
        },
        {
          "id": "rs_compound",
          "label": "复合肥",
          "table": "inputs",
          "category": "fertilizer",
          "low": 9.458994966715375,
          "high": 10.331255541762722,
          "swing": 0.8722605750473473
        },
        {
          "id": "rs_urea",
          "label": "尿素",
          "table": "inputs",
          "category": "fertilizer",
          "low": 9.63764371777551,
          "high": 10.126240621107215,
          "swing": 0.4885969033317039
        },
        {
          "id": "rs_diesel",
          "label": "农机柴油",
          "table": "inputs",
          "category": "fuel",
          "low": 9.669155316064927,
          "high": 10.091684662732554,
          "swing": 0.422529346667627
        },
        {
          "id": "rs_labor",
          "label": "人工",
          "table": "inputs",
          "category": "labor",
          "low": 9.732186542923433,
          "high": 10.023927007857456,
          "swing": 0.2917404649340227
        },
        {
          "id": "rs_snail_seed",
          "label": "种螺",
          "table": "inputs",
          "category": "aquatic_stock",
          "low": 9.747384320797158,
          "high": 10.007855356836098,
          "swing": 0.26047103603893973
        },
        {
          "id": "rs_bran_recycle",
          "label": "自产米糠饲用",
          "table": "recycling",
          "category": "bran_recycle",
          "low": 9.771478216646889,
          "high": 9.980327174097305,
          "swing": 0.20884895745041554
        }
      ]
    }
  ],
  "comparison": [
    {
      "key": "eroi",
      "label": "EROI",
      "unit": "",
      "first": 7.4714,
      "second": 9.8759,
      "difference": 2.4045,
      "changePct": 32.18
    },
    {
      "key": "energyPerTonneRiceMj",
      "label": "稻谷吨能值",
      "unit": "MJ/t",
      "first": 4472.7903,
      "second": 3481.377,
      "difference": -991.4133,
      "changePct": -22.17
    },
    {
      "key": "circularityPct",
      "label": "干物质内部循环率",
      "unit": "%",
      "first": 69.9078,
      "second": 67.1802,
      "difference": -2.7276,
      "changePct": -3.9
    },
    {
      "key": "nSurplusKg",
      "label": "表观氮盈余",
      "unit": "kg N",
      "first": 46.0799,
      "second": 9.5852,
      "difference": -36.4947,
      "changePct": -79.2
    },
    {
      "key": "nUseEfficiencyPct",
      "label": "氮输出效率",
      "unit": "%",
      "first": 63.7655,
      "second": 90.0118,
      "difference": 26.2463,
      "changePct": 41.16
    },
    {
      "key": "aquaticYieldKg",
      "label": "水产品产量",
      "unit": "kg",
      "first": 760,
      "second": 1450,
      "difference": 690,
      "changePct": 90.79
    }
  ],
  "qa": {
    "passed": true,
    "warnings": [
      "数据集被标记为教学示范数据；不得用于真实农场、区域或政策结论",
      "共有 33 行参数标记为 assumption"
    ],
    "checks": [
      {
        "id": "schema",
        "status": "pass",
        "title": "结构与单位",
        "detail": "23 条投入、6 条输出、4 条循环流通过校验。"
      },
      {
        "id": "provenance",
        "status": "warn",
        "title": "数据来源",
        "detail": "33 行仍是假设参数，结论只能用于流程演示。"
      },
      {
        "id": "mass",
        "status": "info",
        "title": "干物质闭合",
        "detail": "开放稻田还受光合、沉降、生物固氮与水分交换影响，本核算不强制输入输出干物质相等。"
      },
      {
        "id": "internal",
        "status": "pass",
        "title": "内部流去重",
        "detail": "秸秆还田与自产米糠仅进入循环表；带出稻谷已扣除自产米糠当量。"
      },
      {
        "id": "interpretation",
        "status": "info",
        "title": "边界解释",
        "detail": "表观盈余不是排放；EROI 分母不含太阳辐射；吨强度仅以带出稻谷为分母。"
      },
      {
        "id": "negative_rice_fish_K2O",
        "status": "warn",
        "title": "稻鱼模式 K2O 表观负盈余",
        "detail": "外部投入减带出产品为 -10.38 kg；需核查土壤供给、未记投入或口径错误。"
      },
      {
        "id": "negative_rice_snail_K2O",
        "status": "warn",
        "title": "稻螺模式 K2O 表观负盈余",
        "detail": "外部投入减带出产品为 -22.75 kg；需核查土壤供给、未记投入或口径错误。"
      }
    ]
  },
  "raw": {
    "inputs": [
      {
        "mode": "rice_fish",
        "item_id": "rf_seed",
        "item": "水稻种子",
        "category": "rice_material",
        "quantity": 15,
        "unit": "kg",
        "dm_fraction": 0.88,
        "n_pct_dm": 1.1,
        "p2o5_pct_dm": 0.4,
        "k2o_pct_dm": 0.5,
        "energy_mj_per_unit": 15,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：稻种含水率与单位质量能值",
        "_row": 2
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_fry",
        "item": "鱼苗",
        "category": "aquatic_stock",
        "quantity": 18,
        "unit": "kg",
        "dm_fraction": 0.25,
        "n_pct_dm": 2.8,
        "p2o5_pct_dm": 1,
        "k2o_pct_dm": 0.2,
        "energy_mj_per_unit": 30,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：鱼苗鲜重与培育能值",
        "_row": 3
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_feed",
        "item": "配方鱼饲料",
        "category": "feed",
        "quantity": 720,
        "unit": "kg",
        "dm_fraction": 0.9,
        "n_pct_dm": 5,
        "p2o5_pct_dm": 1.8,
        "k2o_pct_dm": 1,
        "energy_mj_per_unit": 16.5,
        "uncertainty_pct": 0.12,
        "data_status": "assumption",
        "note": "教学参数：不含自产米糠补饲部分",
        "_row": 4
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_compost",
        "item": "商品有机肥",
        "category": "fertilizer",
        "quantity": 1200,
        "unit": "kg",
        "dm_fraction": 0.45,
        "n_pct_dm": 1.5,
        "p2o5_pct_dm": 0.8,
        "k2o_pct_dm": 1.2,
        "energy_mj_per_unit": 0.8,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：商品有机肥干基养分",
        "_row": 5
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_urea",
        "item": "尿素",
        "category": "fertilizer",
        "quantity": 90,
        "unit": "kg",
        "dm_fraction": 1,
        "n_pct_dm": 46,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 35,
        "uncertainty_pct": 0.08,
        "data_status": "assumption",
        "note": "教学参数：氮按纯养分计",
        "_row": 6
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_compound",
        "item": "复合肥",
        "category": "fertilizer",
        "quantity": 300,
        "unit": "kg",
        "dm_fraction": 1,
        "n_pct_dm": 15,
        "p2o5_pct_dm": 15,
        "k2o_pct_dm": 15,
        "energy_mj_per_unit": 18,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：等比例复合肥",
        "_row": 7
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_water",
        "item": "灌溉水",
        "category": "water",
        "quantity": 12000,
        "unit": "m3",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 0.002,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：仅供水微量能值；泵电单列",
        "_row": 8
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_elec",
        "item": "泵灌与增氧用电",
        "category": "electricity",
        "quantity": 160,
        "unit": "kWh",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 3.6,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：电力按直接能值计",
        "_row": 9
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_diesel",
        "item": "农机柴油",
        "category": "fuel",
        "quantity": 55,
        "unit": "L",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 47.3,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：柴油低位热值",
        "_row": 10
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_labor",
        "item": "人工",
        "category": "labor",
        "quantity": 110,
        "unit": "person_day",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 15.68,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：每工日折 8 h 体力能",
        "_row": 11
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_service",
        "item": "机械与服务",
        "category": "machinery",
        "quantity": 1,
        "unit": "ha_service",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 650,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：整地、插秧与收获服务能值",
        "_row": 12
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_seed",
        "item": "水稻种子",
        "category": "rice_material",
        "quantity": 15,
        "unit": "kg",
        "dm_fraction": 0.88,
        "n_pct_dm": 1.1,
        "p2o5_pct_dm": 0.4,
        "k2o_pct_dm": 0.5,
        "energy_mj_per_unit": 15,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：稻种含水率与单位质量能值",
        "_row": 13
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_snail_seed",
        "item": "种螺",
        "category": "aquatic_stock",
        "quantity": 350,
        "unit": "kg",
        "dm_fraction": 0.22,
        "n_pct_dm": 3,
        "p2o5_pct_dm": 1.1,
        "k2o_pct_dm": 0.2,
        "energy_mj_per_unit": 4,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：种螺鲜重与扩繁能值",
        "_row": 14
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_feed",
        "item": "补充饲料",
        "category": "feed",
        "quantity": 480,
        "unit": "kg",
        "dm_fraction": 0.88,
        "n_pct_dm": 2.5,
        "p2o5_pct_dm": 1.4,
        "k2o_pct_dm": 1.1,
        "energy_mj_per_unit": 12.5,
        "uncertainty_pct": 0.12,
        "data_status": "assumption",
        "note": "教学参数：不含自产米糠部分",
        "_row": 15
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_compost",
        "item": "商品有机肥",
        "category": "fertilizer",
        "quantity": 1400,
        "unit": "kg",
        "dm_fraction": 0.45,
        "n_pct_dm": 1.5,
        "p2o5_pct_dm": 0.8,
        "k2o_pct_dm": 1.2,
        "energy_mj_per_unit": 0.8,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：商品有机肥干基养分",
        "_row": 16
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_urea",
        "item": "尿素",
        "category": "fertilizer",
        "quantity": 75,
        "unit": "kg",
        "dm_fraction": 1,
        "n_pct_dm": 46,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 35,
        "uncertainty_pct": 0.08,
        "data_status": "assumption",
        "note": "教学参数：氮按纯养分计",
        "_row": 17
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_compound",
        "item": "复合肥",
        "category": "fertilizer",
        "quantity": 260,
        "unit": "kg",
        "dm_fraction": 1,
        "n_pct_dm": 15,
        "p2o5_pct_dm": 15,
        "k2o_pct_dm": 15,
        "energy_mj_per_unit": 18,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：等比例复合肥",
        "_row": 18
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_shell",
        "item": "贝壳粉",
        "category": "soil_amendment",
        "quantity": 240,
        "unit": "kg",
        "dm_fraction": 0.98,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 1,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：钙质调理材料；未参与 NPK 平衡",
        "_row": 19
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_water",
        "item": "灌溉水",
        "category": "water",
        "quantity": 10000,
        "unit": "m3",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 0.002,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：仅供水微量能值；泵电单列",
        "_row": 20
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_elec",
        "item": "泵灌与增氧用电",
        "category": "electricity",
        "quantity": 130,
        "unit": "kWh",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 3.6,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：电力按直接能值计",
        "_row": 21
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_diesel",
        "item": "农机柴油",
        "category": "fuel",
        "quantity": 48,
        "unit": "L",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 47.3,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：柴油低位热值",
        "_row": 22
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_labor",
        "item": "人工",
        "category": "labor",
        "quantity": 100,
        "unit": "person_day",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 15.68,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：每工日折 8 h 体力能",
        "_row": 23
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_service",
        "item": "机械与服务",
        "category": "machinery",
        "quantity": 1,
        "unit": "ha_service",
        "dm_fraction": 0,
        "n_pct_dm": 0,
        "p2o5_pct_dm": 0,
        "k2o_pct_dm": 0,
        "energy_mj_per_unit": 620,
        "uncertainty_pct": 0.15,
        "data_status": "assumption",
        "note": "教学参数：整地、插秧与收获服务能值",
        "_row": 24
      }
    ],
    "outputs": [
      {
        "mode": "rice_fish",
        "item_id": "rf_rice_out",
        "item": "带出农场稻谷",
        "category": "exported_rice",
        "quantity": 6200,
        "unit": "kg",
        "dm_fraction": 0.86,
        "n_pct_dm": 1.1,
        "p2o5_pct_dm": 0.4,
        "k2o_pct_dm": 0.3,
        "energy_mj_per_kg_dm": 17.67,
        "uncertainty_pct": 0.08,
        "data_status": "assumption",
        "note": "教学参数：与 600 kg 自产米糠合计 6800 kg 稻谷当量",
        "_row": 2
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_straw_out",
        "item": "带出农场稻草",
        "category": "exported_straw",
        "quantity": 3060,
        "unit": "kg",
        "dm_fraction": 0.85,
        "n_pct_dm": 0.65,
        "p2o5_pct_dm": 0.22,
        "k2o_pct_dm": 2,
        "energy_mj_per_kg_dm": 17.06,
        "uncertainty_pct": 0.12,
        "data_status": "assumption",
        "note": "教学参数：总稻草 6800 kg 的 45%",
        "_row": 3
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_fish_out",
        "item": "成鱼",
        "category": "aquatic_product",
        "quantity": 760,
        "unit": "kg",
        "dm_fraction": 0.26,
        "n_pct_dm": 2.8,
        "p2o5_pct_dm": 1,
        "k2o_pct_dm": 0.2,
        "energy_mj_per_kg_dm": 24.62,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：鲜重、可食/整鱼口径一致",
        "_row": 4
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_rice_out",
        "item": "带出农场稻谷",
        "category": "exported_rice",
        "quantity": 6100,
        "unit": "kg",
        "dm_fraction": 0.86,
        "n_pct_dm": 1.1,
        "p2o5_pct_dm": 0.4,
        "k2o_pct_dm": 0.3,
        "energy_mj_per_kg_dm": 17.67,
        "uncertainty_pct": 0.08,
        "data_status": "assumption",
        "note": "教学参数：与 700 kg 自产米糠合计 6800 kg 稻谷当量",
        "_row": 5
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_straw_out",
        "item": "带出农场稻草",
        "category": "exported_straw",
        "quantity": 3400,
        "unit": "kg",
        "dm_fraction": 0.85,
        "n_pct_dm": 0.65,
        "p2o5_pct_dm": 0.22,
        "k2o_pct_dm": 2,
        "energy_mj_per_kg_dm": 17.06,
        "uncertainty_pct": 0.12,
        "data_status": "assumption",
        "note": "教学参数：总稻草 6800 kg 的 50%",
        "_row": 6
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_snail_out",
        "item": "成螺",
        "category": "aquatic_product",
        "quantity": 1450,
        "unit": "kg",
        "dm_fraction": 0.22,
        "n_pct_dm": 3.1,
        "p2o5_pct_dm": 1.2,
        "k2o_pct_dm": 0.2,
        "energy_mj_per_kg_dm": 23,
        "uncertainty_pct": 0.1,
        "data_status": "assumption",
        "note": "教学参数：鲜重、可食/整螺口径一致",
        "_row": 7
      }
    ],
    "recycling": [
      {
        "mode": "rice_fish",
        "item_id": "rf_straw_return",
        "item": "秸秆还田",
        "category": "straw_return",
        "gross_fresh_kg": 3740,
        "dm_fraction": 0.85,
        "recovery_fraction": 1,
        "n_pct_dm": 0.65,
        "p2o5_pct_dm": 0.22,
        "k2o_pct_dm": 2,
        "energy_mj_per_kg_dm": 17.06,
        "uncertainty_pct": 0.12,
        "data_status": "assumption",
        "note": "教学参数：总稻草的 55% 留在本田块",
        "_row": 2
      },
      {
        "mode": "rice_fish",
        "item_id": "rf_bran_recycle",
        "item": "自产米糠饲用",
        "category": "bran_recycle",
        "gross_fresh_kg": 600,
        "dm_fraction": 0.88,
        "recovery_fraction": 1,
        "n_pct_dm": 1.5,
        "p2o5_pct_dm": 1.8,
        "k2o_pct_dm": 1.4,
        "energy_mj_per_kg_dm": 18,
        "uncertainty_pct": 0.12,
        "data_status": "assumption",
        "note": "教学参数：自产稻谷加工米糠；已从带出稻谷中扣除",
        "_row": 3
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_straw_return",
        "item": "秸秆还田",
        "category": "straw_return",
        "gross_fresh_kg": 3400,
        "dm_fraction": 0.85,
        "recovery_fraction": 1,
        "n_pct_dm": 0.65,
        "p2o5_pct_dm": 0.22,
        "k2o_pct_dm": 2,
        "energy_mj_per_kg_dm": 17.06,
        "uncertainty_pct": 0.12,
        "data_status": "assumption",
        "note": "教学参数：总稻草的 50% 留在本田块",
        "_row": 4
      },
      {
        "mode": "rice_snail",
        "item_id": "rs_bran_recycle",
        "item": "自产米糠饲用",
        "category": "bran_recycle",
        "gross_fresh_kg": 700,
        "dm_fraction": 0.88,
        "recovery_fraction": 1,
        "n_pct_dm": 1.5,
        "p2o5_pct_dm": 1.8,
        "k2o_pct_dm": 1.4,
        "energy_mj_per_kg_dm": 18,
        "uncertainty_pct": 0.12,
        "data_status": "assumption",
        "note": "教学参数：自产稻谷加工米糠；已从带出稻谷中扣除",
        "_row": 5
      }
    ]
  },
  "categoryLabels": {
    "rice_material": "稻作材料",
    "aquatic_stock": "水产种苗",
    "feed": "饲料",
    "fertilizer": "肥料",
    "soil_amendment": "土壤调理剂",
    "water": "灌溉水",
    "electricity": "电力",
    "fuel": "燃油",
    "labor": "人工",
    "machinery": "机械与服务",
    "exported_rice": "带出稻谷",
    "exported_straw": "带出稻草",
    "aquatic_product": "水产品",
    "straw_return": "秸秆还田",
    "bran_recycle": "米糠循环"
  },
  "modeLabels": {
    "rice_fish": "稻鱼模式",
    "rice_snail": "稻螺模式"
  }
};
