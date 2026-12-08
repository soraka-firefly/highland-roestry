export type Language = 'vi' | 'en';
export type PageRoute = 'home' | 'product' | 'factory' | 'sample-box' | 'contact';
export type SampleWeightOption = '300g-green' | '500g-green' | '150g-roast';

export const IMAGES = {
  brandLogo:
    'https://lh3.googleusercontent.com/aida/ALJJyrATfz9_BEHVOs_WlmxAMmgwk5ZO6CVR7Hz0Gytq0Mp2DC3cGpBzVPyegSSO-UHi10hJIXeAvqmdTYJ18KxQWAmbB2DVsH2CC17jP_qfb1390beWEIvE6dzkN9CB6SZFLV1wNn30TGrdaJo-ymSI7ZkNuDJXL_1BBaMbQc51uOX3kxORqkthPQWw_WQoycQY6RbxRSFaL_rSVE-hlq7OcnF91dpfOuG8xehxdPxKJivxuCvxbJU',
  heroDawnHills:
    'https://lh3.googleusercontent.com/aida/ALJJyrB2AOZn_EITFJpfDnZs7UD3iEseNOAYjbpGVG8TPewkP1vRcGYgijQXnNtSLxfQpKG8SJF54f53hRQPDrLDe1fszaMmToMzyIXn3DbcAkqON0ziON-C6LZHVy73JSG6myGfMHh3fPqbik9LOhT2bMWO44URMpq-E20DBSDDQgmDAoj8VpK5GqchJuIWsRblVvOFryOaGTE8fzELWchYMbQTqSLPOFZ6m1v6jNBSjXrqof6KGQZbRRsB7yg',
  factorySortingLine:
    'https://lh3.googleusercontent.com/aida/ALJJyrC_VCCkRlyAtGcgsLktMjaDSLXRy6PjyeD3gL-PogPPxGd4CHw4aa6PFZIRqRDTchmxe_B_x-f8n9jvDyQItyv2otAV-JS1otzuvMMZ9YkGGCY0kf18wOBgxEnZc6lgiqHSBY-HW8BBw4KSs2eQHcjB-3LyQ9rHrPWc37u7z2tpt6LPvVcAP7B4pOvfermKLmsOD_C5yJ-XeMvgQoHX3U0Q-CctHZwvYgNx9_5Y-gS02h0MqNbH-Bdvx-qaMBWmZg',
  greenCoffeeBeans:
    'https://lh3.googleusercontent.com/aida/ALJJyrAMrBHf7gksUzqPIXWsSdgDh14Cmw40DMUH53joF-UcLjXtss_VVOVQ3RPk2VD--GQjsy6oiAj1wJhuRirJ1RitQ2FR8f1Y63Kc3dTnRYOARzDFFUZmEVbYPZi-drxz3TS0ku8kJw9FyCURKqWLIiV8R58t51eUCYQvtFL_qlcFZvsoDMuEb1qo8OxaK3VkyKFJTtPY8MM4D0HYlYtTCODd88IrfYmMzz2sUyoFu_zaMFln_Wlv9LSUgZLHGTg',
  cuppingLabQc:
    'https://lh3.googleusercontent.com/aida/ALJJyrAaEX_Cv5aSikxTI0FFwN8W5rqbHV0TVJyJp3LLgBnOWaXdRi4SSc-DaIc8Pbe-U8u6-DHSsGnJ8X5MKaq0j0z-5EXzBGEtRSqbdP0PG3vy3JTKYwZAtab2572mIcY-SQT_gbQDIOlQHVHauBUa12KTExzWpbY6sFHXVJQJ6px3X9fgbsgRXH3gERW9WF0N19C6Lc-uWLbRcEEUTF571Ng9i2cAwPAx1wd4HF4b8YykmqBPP5SKVEDR9g',
  juteExportBags:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqot2V6YnL-QGO7GpLVnTw5pgmCOaq7--vYvPk-PlED-6Yg9h0l-UFHVdSZSlmDmO0CtrtxJBxMwIfxizKSilg95p8ySMkSlV8h4n2eNYf2La8-c2ni3dD5SSn4bjPVmOhsIQIRfx7SM4sRH99I8zF9nDgdAOK-43tI-6YKvZWaHtXsr2hFte8xvJCOb0OZ1vsZHWq81q7WbvugCzGacBEit1k3dwubEeAzBV3Gy3v_3fzWelgQW5QGkKF',
} as const;

export interface CoffeeLot {
  id: string;
  code: string;
  species: 'ARABICA' | 'ROBUSTA';
  score: string;
  scoreShort: string;
  scoreVariant: 'pine' | 'basalt';
  elevation: string;
  elevationShort: string;
  processShort: string;
  screenShort: string;
  moisture: string;
  waterActivity: string;
  moqShort: string;
  hsCode: string;
  availableMt: string;
  image: string;
  title: Record<Language, string>;
  sampleTitle: Record<Language, string>;
  pdpTitle: Record<Language, string>;
  cardDesc: Record<Language, string>;
  cardDescMobile: Record<Language, string>;
  pdpDesc: Record<Language, string>;
  pdpDescMobile: Record<Language, string>;
  crumbRegion: Record<Language, string>;
  processBadge: Record<Language, string>;
  cuppingNotes: Record<Language, string>;
  cuppingNotesMobile: Record<Language, string>;
  cuppingMetrics: {
    fragrance: string;
    acidity: string;
    body: string;
    sweetness: string;
  };
  packaging: {
    standard: Record<Language, string>;
    fcl: Record<Language, string>;
    lcl: Record<Language, string>;
    port: Record<Language, string>;
  };
  specs: {
    hsMethod: Record<Language, string>;
    varietyValue: Record<Language, string>;
    varietyMethod: Record<Language, string>;
    screenValue: Record<Language, string>;
    screenValueMobile: Record<Language, string>;
    screenMethod: Record<Language, string>;
    moistureValue: Record<Language, string>;
    moistureValueMobile: string;
    moistureMethod: string;
    defectsValue: Record<Language, string>;
    defectsValueMobile: Record<Language, string>;
    defectsMethod: Record<Language, string>;
    moqValue: Record<Language, string>;
    moqMethod: Record<Language, string>;
  };
}

export const COFFEE_LOTS: CoffeeLot[] = [
  {
    id: 'cd-2604',
    code: 'CD-2604',
    species: 'ARABICA',
    score: '85.50 SCA',
    scoreShort: '85.50 PTS',
    scoreVariant: 'pine',
    elevation: '1,550m ASL',
    elevationShort: '1,550m',
    processShort: 'Washed',
    screenShort: 'S18 / 90%',
    moisture: '11.5%',
    waterActivity: '0.56 aw',
    moqShort: "1 x 20' FCL",
    hsCode: '0901.11.10',
    availableMt: '38.4',
    image: IMAGES.greenCoffeeBeans,
    title: {
      vi: 'Cầu Đất Catimor Sơ Chế Ướt',
      en: 'Cau Dat Catimor Washed',
    },
    sampleTitle: {
      vi: 'Cầu Đất Arabica Catimor — Sơ Chế Ướt',
      en: 'Cau Dat Arabica Catimor — Washed',
    },
    pdpTitle: {
      vi: 'Cầu Đất Arabica Catimor — Cà Phê Nhân Xanh',
      en: 'Cau Dat Arabica Catimor — Green Coffee Beans',
    },
    cardDesc: {
      vi: "Hương hoa nhài, caramel, vị chua cam chanh thanh mát. Đóng bao đay 60 kg + túi GrainPro. MOQ: 1 x 20' FCL (19.2 tấn).",
      en: "Floral jasmine, caramel, crisp citrus acidity. Packed in 60 kg GrainPro + Jute. MOQ: 1 x 20' FCL (19.2 MT).",
    },
    cardDescMobile: {
      vi: "Hương hoa nhài, caramel, vị chua cam chanh thanh mát. Bao đay 60 kg + GrainPro. MOQ: 1 x 20' FCL.",
      en: "Floral jasmine, caramel, crisp citrus acidity. 60 kg GrainPro + Jute. MOQ: 1 x 20' FCL.",
    },
    pdpDesc: {
      vi: 'Arabica vùng cao đơn nguồn trồng trên dải đất đỏ bazan Cầu Đất, Lâm Đồng. Lô hàng chuyên biệt xuất khẩu sỉ B2B — sẵn sàng giao nguyên container (FCL) hoặc đơn thử nghiệm LCL.',
      en: 'Single-origin highland Arabica grown on volcanic basalt ridges in Cau Dat, Lam Dong. Strictly B2B wholesale export lot—available for full container load (FCL) and trial LCL shipments.',
    },
    pdpDescMobile: {
      vi: 'Arabica vùng cao đơn nguồn trồng trên dải đất đỏ bazan Cầu Đất, Lâm Đồng. Chuyên biệt xuất khẩu sỉ B2B (FCL & LCL).',
      en: 'Single-origin highland Arabica grown on volcanic basalt ridges in Cau Dat, Lam Dong. Strictly B2B wholesale export (FCL & LCL).',
    },
    crumbRegion: {
      vi: 'Arabica Lâm Đồng',
      en: 'Lam Dong Arabica',
    },
    processBadge: {
      vi: 'Sơ chế ướt (Washed)',
      en: 'Washed Process',
    },
    cuppingNotes: {
      vi: 'Ghi chú hương vị: Hoa nhài trắng, đường mía, vị chua mận vàng thanh khiết, thể chất mượt mà với hậu vị cacao ngòi.',
      en: 'Tasting Notes: White jasmine blossom, cane sugar, yellow plum acidity, clean silky mouthfeel with cacao nib finish.',
    },
    cuppingNotesMobile: {
      vi: 'Hoa nhài trắng, đường mía, vị chua mận vàng thanh khiết, hậu vị cacao ngòi.',
      en: 'White jasmine blossom, cane sugar, yellow plum acidity, cacao nib finish.',
    },
    cuppingMetrics: {
      fragrance: '8.25',
      acidity: '8.00',
      body: '7.75',
      sweetness: '10.00',
    },
    packaging: {
      standard: {
        vi: 'Bao đay 60 kg + Túi lót GrainPro',
        en: '60 kg Jute Bag + GrainPro Liner',
      },
      fcl: {
        vi: '320 Bao = 19.20 Tấn',
        en: '320 Bags = 19.20 MT',
      },
      lcl: {
        vi: 'Tối thiểu 300 kg (5 Bao)',
        en: 'Min 300 kg (5 Bags)',
      },
      port: {
        vi: 'Cát Lái (TP.HCM) • 10–14 Ngày',
        en: 'Cat Lai (HCMC) • 10–14 Days',
      },
    },
    specs: {
      hsMethod: {
        vi: 'Cà phê nhân chưa rang, chưa khử caffein (Arabica)',
        en: 'Coffee, not roasted, not decaffeinated (Arabica)',
      },
      varietyValue: {
        vi: '100% Arabica Catimor (Cầu Đất, Lâm Đồng)',
        en: '100% Arabica Catimor (Cau Dat, Lam Dong)',
      },
      varietyMethod: {
        vi: 'Cấp C/O Form A / E / EUR.1 theo thị trường',
        en: 'C/O Form A / E / EUR.1 Available',
      },
      screenValue: {
        vi: 'Sàng 18 (Tối thiểu 90%)',
        en: 'Screen 18 (Min 90%)',
      },
      screenValueMobile: {
        vi: 'Sàng 18 (≥90%)',
        en: 'Screen 18 (≥90%)',
      },
      screenMethod: {
        vi: 'Phân tích sàng chuẩn ISO 4150',
        en: 'ISO 4150 Sieve Analysis',
      },
      moistureValue: {
        vi: 'Tối đa 11.5% / 0.56 aw',
        en: '11.5% Max / 0.56 aw',
      },
      moistureValueMobile: '11.5% / 0.56 aw',
      moistureMethod: 'ISO 6673 / Rotronic Aw',
      defectsValue: {
        vi: '0 Lỗi sơ cấp / Tối đa 3 Thứ cấp / 300g',
        en: '0 Primary / Max 3 Secondary per 300g',
      },
      defectsValueMobile: {
        vi: '0 Sơ cấp / ≤3 Thứ cấp',
        en: '0 Primary / ≤3 Secondary',
      },
      defectsMethod: {
        vi: 'Bắn màu quang học Buhler Sortex + Nhặt tay',
        en: 'Buhler Sortex Optical + Hand-Pick',
      },
      moqValue: {
        vi: "19.2 Tấn (20' FCL) / Bao đay 60kg + GrainPro",
        en: "19.2 MT (20' FCL) / 60kg Jute + GrainPro",
      },
      moqMethod: {
        vi: 'Hỗ trợ Big Bag 1.000kg hoặc Thùng hút chân không 30kg',
        en: 'Big Bag 1,000kg or 30kg Vacuum Box on request',
      },
    },
  },
  {
    id: 'dl-2611',
    code: 'DL-2611',
    species: 'ROBUSTA',
    score: '83.25 CQI',
    scoreShort: '83.25 PTS',
    scoreVariant: 'basalt',
    elevation: '820m ASL',
    elevationShort: '820m',
    processShort: 'Honey',
    screenShort: 'S18 / 95%',
    moisture: '11.8%',
    waterActivity: '0.57 aw',
    moqShort: "1 x 20' FCL",
    hsCode: '0901.11.10',
    availableMt: '57.6',
    image: IMAGES.greenCoffeeBeans,
    title: {
      vi: 'Đắk Lắk Fine Robusta Honey',
      en: 'Dak Lak Fine Robusta Honey',
    },
    sampleTitle: {
      vi: 'Đắk Lắk Fine Robusta — Honey',
      en: 'Dak Lak Fine Robusta — Honey',
    },
    pdpTitle: {
      vi: 'Đắk Lắk Fine Robusta Honey — Cà Phê Nhân Xanh',
      en: 'Dak Lak Fine Robusta Honey — Green Coffee Beans',
    },
    cardDesc: {
      vi: 'Sô-cô-la đen 70%, hạt phỉ rang, crema espresso dày mịn. 0% lỗi sơ cấp. Mã HS 0901.11.10.',
      en: '70% dark chocolate, toasted hazelnut, thick espresso crema. Zero primary defects. HS Code 0901.11.10.',
    },
    cardDescMobile: {
      vi: 'Sô-cô-la đen 70%, hạt phỉ rang, crema espresso dày mịn. 0% lỗi sơ cấp. Mã HS 0901.11.10.',
      en: '70% dark chocolate, toasted hazelnut, thick espresso crema. Zero primary defects. HS 0901.11.10.',
    },
    pdpDesc: {
      vi: 'Fine Robusta tuyển chọn từ Buôn Ma Thuột, Đắk Lắk — 100% quả chín đỏ phơi giàn Honey. Thiết kế cho dòng espresso Ý cao cấp và phối trộn thương mại đặc sản.',
      en: 'Select Fine Robusta from Buon Ma Thuot, Dak Lak—100% ripe red cherry honey-processed on raised beds. Tailored for Italian espresso blends and specialty commercial roasters.',
    },
    pdpDescMobile: {
      vi: 'Fine Robusta tuyển chọn từ Đắk Lắk — 100% quả chín đỏ phơi giàn Honey, đạt chuẩn CQI Fine Robusta.',
      en: 'Select Fine Robusta from Dak Lak—100% ripe red cherry honey-processed, certified CQI Fine Robusta.',
    },
    crumbRegion: {
      vi: 'Fine Robusta Đắk Lắk',
      en: 'Dak Lak Fine Robusta',
    },
    processBadge: {
      vi: 'Sơ chế Honey (Red Honey)',
      en: 'Honey Process',
    },
    cuppingNotes: {
      vi: 'Ghi chú hương vị: Sô-cô-la đen 70%, hạt phỉ rang, mật mía, thể chất sánh dày với lớp crema espresso bền mịn.',
      en: 'Tasting Notes: 70% dark chocolate, toasted hazelnut, molasses sweetness, heavy syrupy body with dense espresso crema.',
    },
    cuppingNotesMobile: {
      vi: 'Sô-cô-la đen 70%, hạt phỉ rang, mật mía, lớp crema espresso dày mịn.',
      en: '70% dark chocolate, toasted hazelnut, molasses, dense espresso crema.',
    },
    cuppingMetrics: {
      fragrance: '8.00',
      acidity: '7.50',
      body: '8.50',
      sweetness: '9.50',
    },
    packaging: {
      standard: {
        vi: 'Bao đay 60 kg + Túi lót GrainPro',
        en: '60 kg Jute Bag + GrainPro Liner',
      },
      fcl: {
        vi: '320 Bao = 19.20 Tấn',
        en: '320 Bags = 19.20 MT',
      },
      lcl: {
        vi: 'Tối thiểu 300 kg (5 Bao)',
        en: 'Min 300 kg (5 Bags)',
      },
      port: {
        vi: 'Cát Lái (TP.HCM) • 7–10 Ngày',
        en: 'Cat Lai (HCMC) • 7–10 Days',
      },
    },
    specs: {
      hsMethod: {
        vi: 'Cà phê nhân chưa rang, chưa khử caffein (Robusta)',
        en: 'Coffee, not roasted, not decaffeinated (Robusta)',
      },
      varietyValue: {
        vi: '100% Robusta TR4 / TR9 (Buôn Ma Thuột, Đắk Lắk)',
        en: '100% Robusta TR4 / TR9 (Buon Ma Thuot, Dak Lak)',
      },
      varietyMethod: {
        vi: 'Cấp C/O Form A / E / EUR.1 theo thị trường',
        en: 'C/O Form A / E / EUR.1 Available',
      },
      screenValue: {
        vi: 'Sàng 18 (Tối thiểu 95%)',
        en: 'Screen 18 (Min 95%)',
      },
      screenValueMobile: {
        vi: 'Sàng 18 (≥95%)',
        en: 'Screen 18 (≥95%)',
      },
      screenMethod: {
        vi: 'Phân tích sàng chuẩn ISO 4150',
        en: 'ISO 4150 Sieve Analysis',
      },
      moistureValue: {
        vi: 'Tối đa 11.8% / 0.57 aw',
        en: '11.8% Max / 0.57 aw',
      },
      moistureValueMobile: '11.8% / 0.57 aw',
      moistureMethod: 'ISO 6673 / Rotronic Aw',
      defectsValue: {
        vi: '0 Lỗi sơ cấp / Tối đa 4 Thứ cấp / 300g',
        en: '0 Primary / Max 4 Secondary per 300g',
      },
      defectsValueMobile: {
        vi: '0 Sơ cấp / ≤4 Thứ cấp',
        en: '0 Primary / ≤4 Secondary',
      },
      defectsMethod: {
        vi: 'Bắn màu quang học Buhler Sortex + Nhặt tay',
        en: 'Buhler Sortex Optical + Hand-Pick',
      },
      moqValue: {
        vi: "19.2 Tấn (20' FCL) / Bao đay 60kg + GrainPro",
        en: "19.2 MT (20' FCL) / 60kg Jute + GrainPro",
      },
      moqMethod: {
        vi: 'Hỗ trợ Big Bag 1.000kg cho nhà rang công nghiệp',
        en: '1,000kg Big Bag available for industrial roasters',
      },
    },
  },
  {
    id: 'sl-2608',
    code: 'SL-2608',
    species: 'ARABICA',
    score: '85.75 SCA',
    scoreShort: '85.75 PTS',
    scoreVariant: 'pine',
    elevation: '1,350m ASL',
    elevationShort: '1,350m',
    processShort: 'Natural',
    screenShort: 'S16+',
    moisture: '11.6%',
    waterActivity: '0.55 aw',
    moqShort: '8.4 MT Micro-Lot',
    hsCode: '0901.11.10',
    availableMt: '8.4',
    image: IMAGES.greenCoffeeBeans,
    title: {
      vi: 'Sơn La Phơi Giàn Natural',
      en: 'Son La Raised-Bed Natural',
    },
    sampleTitle: {
      vi: 'Sơn La Arabica — Phơi Giàn Natural',
      en: 'Son La Arabica — Raised-Bed Natural',
    },
    pdpTitle: {
      vi: 'Sơn La Arabica — Phơi Giàn Natural',
      en: 'Son La Arabica — Raised-Bed Natural',
    },
    cardDesc: {
      vi: 'Hương mít chín, mứt dâu rừng, hậu vị ngọt rượu vang. Phơi giàn chậm 24 ngày. Micro-lot giới hạn 8.4 tấn.',
      en: 'Ripe jackfruit, wild berry jam, winey sweetness. 24-day slow raised-bed drying. Limited 8.4 MT micro-lot.',
    },
    cardDescMobile: {
      vi: 'Hương mít chín, mứt dâu rừng, hậu vị ngọt rượu vang. Phơi giàn chậm 24 ngày. Micro-lot 8.4 tấn.',
      en: 'Ripe jackfruit, wild berry jam, winey sweetness. 24-day slow raised-bed drying. 8.4 MT micro-lot.',
    },
    pdpDesc: {
      vi: 'Micro-lot Arabica Sơn La phơi giàn chậm 24 ngày trong nhà kính thông gió Tây Bắc. Sản lượng giới hạn 8.4 tấn dành cho nhà rang đặc sản filter và omni-roast.',
      en: 'Limited Son La Arabica micro-lot slow-dried for 24 days on raised beds in highland solar greenhouses. 8.4 MT allocation for specialty filter and omni-roast programs.',
    },
    pdpDescMobile: {
      vi: 'Micro-lot Arabica Sơn La phơi giàn chậm 24 ngày. Sản lượng giới hạn 8.4 tấn cho nhà rang đặc sản.',
      en: 'Limited Son La Arabica micro-lot slow-dried 24 days on raised beds. 8.4 MT allocation.',
    },
    crumbRegion: {
      vi: 'Arabica Sơn La',
      en: 'Son La Arabica',
    },
    processBadge: {
      vi: 'Phơi giàn Natural (24 Ngày)',
      en: 'Raised-Bed Natural',
    },
    cuppingNotes: {
      vi: 'Ghi chú hương vị: Mít chín, mứt dâu rừng, nho khô, vị ngọt rượu vang kéo dài với cấu trúc cân bằng.',
      en: 'Tasting Notes: Ripe jackfruit, wild berry jam, raisin, lingering winey sweetness with balanced structure.',
    },
    cuppingNotesMobile: {
      vi: 'Mít chín, mứt dâu rừng, nho khô, hậu vị ngọt rượu vang kéo dài.',
      en: 'Ripe jackfruit, wild berry jam, raisin, lingering winey sweetness.',
    },
    cuppingMetrics: {
      fragrance: '8.50',
      acidity: '8.25',
      body: '8.25',
      sweetness: '10.00',
    },
    packaging: {
      standard: {
        vi: 'Thùng hút chân không 30 kg / Bao đay GrainPro',
        en: '30 kg Vacuum Box / GrainPro Jute',
      },
      fcl: {
        vi: 'Micro-Lot Tối Đa 8.40 Tấn (140 Bao)',
        en: 'Micro-Lot Cap 8.40 MT (140 Bags)',
      },
      lcl: {
        vi: 'Tối thiểu 300 kg (10 Thùng 30kg)',
        en: 'Min 300 kg (10 x 30kg Boxes)',
      },
      port: {
        vi: 'Hải Phòng / Cát Lái • 10–14 Ngày',
        en: 'Hai Phong / Cat Lai • 10–14 Days',
      },
    },
    specs: {
      hsMethod: {
        vi: 'Cà phê nhân chưa rang, chưa khử caffein (Arabica)',
        en: 'Coffee, not roasted, not decaffeinated (Arabica)',
      },
      varietyValue: {
        vi: '100% Arabica Catimor (Mai Sơn, Sơn La)',
        en: '100% Arabica Catimor (Mai Son, Son La)',
      },
      varietyMethod: {
        vi: 'Cấp C/O Form A / E / EUR.1 + Dữ liệu lô vườn',
        en: 'C/O Form A / E / EUR.1 + Farm Lot Traceability',
      },
      screenValue: {
        vi: 'Sàng 16+ (Tối thiểu 92%)',
        en: 'Screen 16+ (Min 92%)',
      },
      screenValueMobile: {
        vi: 'Sàng 16+ (≥92%)',
        en: 'Screen 16+ (≥92%)',
      },
      screenMethod: {
        vi: 'Phân tích sàng chuẩn ISO 4150',
        en: 'ISO 4150 Sieve Analysis',
      },
      moistureValue: {
        vi: 'Tối đa 11.6% / 0.55 aw',
        en: '11.6% Max / 0.55 aw',
      },
      moistureValueMobile: '11.6% / 0.55 aw',
      moistureMethod: 'ISO 6673 / Rotronic Aw',
      defectsValue: {
        vi: '0 Lỗi sơ cấp / Tối đa 2 Thứ cấp / 300g',
        en: '0 Primary / Max 2 Secondary per 300g',
      },
      defectsValueMobile: {
        vi: '0 Sơ cấp / ≤2 Thứ cấp',
        en: '0 Primary / ≤2 Secondary',
      },
      defectsMethod: {
        vi: 'Bắn màu quang học Buhler Sortex + Nhặt tay 2 lần',
        en: 'Buhler Sortex Optical + Double Hand-Pick',
      },
      moqValue: {
        vi: '300 kg (LCL) / Toàn lô 8.4 Tấn',
        en: '300 kg (LCL) / Full 8.4 MT Micro-Lot',
      },
      moqMethod: {
        vi: 'Đóng gói hút chân không 15kg x 2 trong thùng carton',
        en: 'Twin 15kg vacuum bricks inside export carton',
      },
    },
  },
];

export const SAMPLE_WEIGHT_OPTIONS: {
  id: SampleWeightOption;
  grams: number;
  label: Record<Language, string>;
}[] = [
  {
    id: '300g-green',
    grams: 300,
    label: { vi: '300g Nhân xanh', en: '300g Green' },
  },
  {
    id: '500g-green',
    grams: 500,
    label: { vi: '500g Nhân xanh', en: '500g Green' },
  },
  {
    id: '150g-roast',
    grams: 150,
    label: { vi: '150g Rang mẫu', en: '150g Sample Roast' },
  },
];

export interface SampleCartItem {
  lotId: string;
  weight: SampleWeightOption;
}

export const DEFAULT_SAMPLE_CART: SampleCartItem[] = [
  { lotId: 'cd-2604', weight: '300g-green' },
  { lotId: 'dl-2611', weight: '300g-green' },
  { lotId: 'sl-2608', weight: '300g-green' },
];
