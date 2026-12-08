import { Language } from './coffeeData';

export const UI_COPY: Record<
  Language,
  {
    nav_origins: string;
    nav_spec: string;
    nav_factory: string;
    nav_contact: string;
    nav_contact_mobile: string;
    nav_sample_box: string;
    hero_badge: string;
    hero_badge_mobile: string;
    hero_title: string;
    hero_desc: string;
    hero_desc_mobile: string;
    hero_cta_primary: string;
    hero_cta_primary_mobile: string;
    hero_cta_secondary: string;
    metric_cupping: string;
    metric_cupping_short: string;
    metric_elevation: string;
    metric_elevation_short: string;
    metric_capacity: string;
    metric_capacity_short: string;
    origin_label: string;
    origin_label_short: string;
    origin_name: string;
    origin_name_short: string;
    lots_eyebrow: string;
    lots_title: string;
    lots_subtitle: string;
    lots_subtitle_mobile: string;
    spec_elevation: string;
    spec_process: string;
    spec_screen: string;
    btn_view_rfq: string;
    btn_view_rfq_mobile: string;
    btn_add_sample: string;
    btn_add_sample_mobile: string;
    btn_in_sample_box: string;
    factory_eyebrow: string;
    factory_title: string;
    factory_desc: string;
    factory_desc_mobile: string;
    factory_cta: string;
    footer_about: string;
    footer_about_mobile: string;
    footer_nav: string;
    footer_spec: string;
    footer_factory: string;
    footer_desk: string;
    footer_desk_short: string;
    footer_address: string;
    // PDP
    lot_selector_label: string;
    lot_status_prefix: string;
    lot_status_suffix: string;
    img_caption_prefix: string;
    img_caption_crop: string;
    img_caption_right: string;
    cupping_title: string;
    cup_fragrance: string;
    cup_acidity: string;
    cup_body: string;
    cup_sweetness: string;
    m_cupping: string;
    m_elevation: string;
    m_moisture: string;
    pack_title: string;
    pack_title_mobile: string;
    pack_std_label: string;
    pack_fcl_label: string;
    pack_fcl_label_mobile: string;
    pack_lcl_label: string;
    pack_port_label: string;
    pack_port_label_mobile: string;
    btn_rfq: string;
    btn_rfq_mobile: string;
    btn_add_300g: string;
    tech_eyebrow: string;
    tech_title: string;
    tech_title_mobile: string;
    tech_note: string;
    th_param: string;
    th_spec: string;
    th_method: string;
    td_hs_label: string;
    td_hs_label_mobile: string;
    td_var_label: string;
    td_screen_label: string;
    td_moist_label: string;
    td_moist_label_mobile: string;
    td_def_label: string;
    td_def_label_mobile: string;
    td_moq_label: string;
    rfq_eyebrow: string;
    rfq_title: string;
    rfq_title_mobile: string;
    rfq_desc: string;
    rfq_docs_title: string;
    rfq_doc1: string;
    rfq_doc2: string;
    rfq_doc3: string;
    f_company: string;
    p_company_rfq: string;
    f_email: string;
    f_volume: string;
    f_volume_short: string;
    vol_options: string[];
    f_incoterms: string;
    p_incoterms: string;
    f_notes: string;
    p_notes: string;
    btn_submit_rfq: string;
    // Factory Profile
    fp_hero_title: string;
    fp_hero_title_mobile: string;
    fp_hero_desc: string;
    fp_hero_desc_mobile: string;
    fp_hero_cta: string;
    m1_label: string;
    m1_label_mobile: string;
    m1_val: string;
    m1_sub: string;
    m2_label: string;
    m2_label_mobile: string;
    m2_sub: string;
    m3_label: string;
    m3_label_mobile: string;
    m3_sub: string;
    m4_label: string;
    m4_label_mobile: string;
    m4_sub: string;
    qc_eyebrow: string;
    qc_eyebrow_mobile: string;
    qc_title: string;
    qc_title_mobile: string;
    qc1_title: string;
    qc1_title_mobile: string;
    qc1_desc: string;
    qc1_desc_mobile: string;
    qc2_title: string;
    qc2_title_mobile: string;
    qc2_desc: string;
    qc2_desc_mobile: string;
    qc3_title: string;
    qc3_title_mobile: string;
    qc3_desc: string;
    qc3_desc_mobile: string;
    qc4_title: string;
    qc4_title_mobile: string;
    qc4_desc: string;
    qc4_desc_mobile: string;
    lab_eyebrow: string;
    lab_eyebrow_mobile: string;
    lab_title: string;
    lab_desc: string;
    lab_desc_mobile: string;
    pack_eyebrow: string;
    pack_card_title: string;
    pack_card_title_mobile: string;
    pack_card_desc: string;
    pack_card_desc_mobile: string;
    cert_eyebrow: string;
    cert_eyebrow_mobile: string;
    cert_title: string;
    cert_eudr: string;
    c1_title: string;
    c1_desc: string;
    c1_desc_mobile: string;
    c2_title: string;
    c2_desc: string;
    c3_title: string;
    c3_desc: string;
    c3_desc_mobile: string;
    c4_title: string;
    c4_desc: string;
    // Sample Box
    sb_eyebrow: string;
    sb_eyebrow_mobile: string;
    sb_title_prefix: string;
    sb_title_suffix: string;
    sb_title_mobile_prefix: string;
    sb_badge: string;
    sb_empty_title: string;
    sb_empty_desc: string;
    sb_empty_cta: string;
    sb_add_more: string;
    policy_title: string;
    policy_title_mobile: string;
    policy_desc: string;
    policy_desc_mobile: string;
    aside_title: string;
    aside_title_mobile: string;
    aside_total_prefix: string;
    f_contact: string;
    p_contact: string;
    f_addr: string;
    f_addr_mobile: string;
    p_addr: string;
    f_vol: string;
    sb_vol_options: string[];
    f_courier: string;
    p_courier: string;
    btn_dispatch: string;
    // Contact
    ct_eyebrow: string;
    ct_eyebrow_mobile: string;
    ct_title: string;
    ct_title_mobile: string;
    ct_desc: string;
    ct_desc_mobile: string;
    hq_eyebrow: string;
    hq_eyebrow_mobile: string;
    hq_title: string;
    hq_addr: string;
    hq_addr_mobile: string;
    hq_port: string;
    mill_eyebrow: string;
    mill_eyebrow_mobile: string;
    mill_title: string;
    mill_addr: string;
    mill_addr_mobile: string;
    mill_hours: string;
    cred_eyebrow: string;
    cred_eyebrow_mobile: string;
    cred_tax: string;
    cred_pay: string;
    form_title: string;
    form_sub: string;
    form_sub_mobile: string;
    f_name: string;
    p_name: string;
    f_company_contact: string;
    p_company_contact: string;
    f_email_work: string;
    f_topic: string;
    ct_topics: string[];
    f_msg: string;
    p_msg: string;
    btn_send: string;
    btn_send_mobile: string;
    // Feedback & Validation
    err_required: string;
    err_email: string;
    err_empty_box: string;
    rfq_success_title: string;
    rfq_success_desc: string;
    sb_success_title: string;
    sb_success_desc: string;
    ct_success_title: string;
    ct_success_desc: string;
    btn_new_request: string;
    toast_added_sample: string;
    toast_already_in_box: string;
    toast_removed_sample: string;
    toast_view_box: string;
  }
> = {
  vi: {
    nav_origins: 'Vùng trồng & Lô hàng',
    nav_spec: 'Thông số B2B',
    nav_factory: 'Nhà máy & QC',
    nav_contact: 'Liên hệ',
    nav_contact_mobile: 'Liên hệ Xuất khẩu',
    nav_sample_box: 'Giỏ mẫu',
    hero_badge: 'Vụ mùa mới 2025/2026 • Thu hoạch trực tiếp',
    hero_badge_mobile: 'Vụ mùa mới 2025/2026',
    hero_title: 'Cà Phê Nhân Xanh Đất Đỏ Bazan Cho Nhà Rang Toàn Cầu',
    hero_desc:
      'Fine Robusta và Arabica đặc sản tuyển chọn trực tiếp từ cao nguyên Lâm Đồng & Đắk Lắk. Bắn màu quang học, kiểm định Q-Grader và đóng container chuẩn xuất khẩu B2B.',
    hero_desc_mobile:
      'Fine Robusta và Arabica đặc sản tuyển chọn trực tiếp từ cao nguyên Lâm Đồng & Đắk Lắk. Bắn màu quang học, kiểm định Q-Grader và đóng container chuẩn B2B.',
    hero_cta_primary: 'Xem Thông số Lô hàng & Báo giá',
    hero_cta_primary_mobile: 'Xem Thông số & Báo giá',
    hero_cta_secondary: 'Hồ sơ Năng lực Nhà máy',
    metric_cupping: 'Điểm Cupping Cao Nhất',
    metric_cupping_short: 'Cupping',
    metric_elevation: 'Độ Cao Vùng Trồng',
    metric_elevation_short: 'Độ cao',
    metric_capacity: 'Công Suất Xuất Khẩu',
    metric_capacity_short: 'Công suất',
    origin_label: 'Vùng Nguyên Liệu Tiêu Biểu',
    origin_label_short: 'Vùng Nguyên Liệu',
    origin_name: 'Cầu Đất, Lâm Đồng — Đất Đỏ Bazan',
    origin_name_short: 'Cầu Đất, Lâm Đồng',
    lots_eyebrow: 'Lô Hàng Xuất Khẩu Hiện Có',
    lots_title: 'Arabica Đặc Sản & Fine Robusta',
    lots_subtitle:
      'Mỗi lô hàng đều được kiểm định độ ẩm (11.5–12.0%), tỷ lệ lỗi và điểm thử nếm SCA/CQI trước khi đóng container.',
    lots_subtitle_mobile:
      'Kiểm định độ ẩm (11.5–12.0%), tỷ lệ lỗi và điểm thử nếm SCA/CQI trước khi đóng container.',
    spec_elevation: 'Độ cao',
    spec_process: 'Sơ chế',
    spec_screen: 'Sàng',
    btn_view_rfq: 'Xem Thông số & RFQ',
    btn_view_rfq_mobile: 'Xem & RFQ',
    btn_add_sample: '+ Mẫu thử',
    btn_add_sample_mobile: '+ Mẫu',
    btn_in_sample_box: 'Đã chọn',
    factory_eyebrow: 'Nhà Máy & An Toàn Thực Phẩm',
    factory_title: 'Xay Xát Chính Xác & Cung Ứng Quanh Năm',
    factory_desc:
      'Hệ thống nhà máy tại Lâm Đồng & Bình Dương trang bị máy bắn màu quang học Buhler Sortex, kho kiểm soát ẩm 3.500 m² và phòng Lab Q-Grader tại chỗ — bảo đảm độ đồng đều kích cỡ hạt và tiêu chuẩn không lỗi cho nhà nhập khẩu EU, Mỹ và Nhật Bản.',
    factory_desc_mobile:
      'Nhà máy Lâm Đồng & Bình Dương trang bị máy bắn màu Buhler Sortex, kho kiểm soát ẩm 3.500 m² và phòng Lab Q-Grader tại chỗ.',
    factory_cta: 'Xem Hồ sơ Nhà máy',
    footer_about:
      'Nhà xuất khẩu cà phê nhân xanh B2B trực tiếp từ Việt Nam. Giao hàng FOB Cát Lái (TP.HCM) & CIF toàn cầu. Chuyên Fine Robusta & Arabica đặc sản cao nguyên.',
    footer_about_mobile:
      'Nhà xuất khẩu cà phê nhân xanh B2B trực tiếp từ Việt Nam. Giao hàng FOB Cát Lái (TP.HCM) & CIF toàn cầu.',
    footer_nav: 'Điều hướng',
    footer_spec: 'Thông số Lô hàng B2B',
    footer_factory: 'Nhà máy & Năng lực',
    footer_desk: 'Văn phòng Xuất khẩu',
    footer_desk_short: 'Xuất khẩu',
    footer_address: 'Quận 1, TP. Hồ Chí Minh, Việt Nam',
    lot_selector_label: 'Chọn Lô Xuất Khẩu:',
    lot_status_prefix: 'Sẵn sàng xuất khẩu • Còn',
    lot_status_suffix: 'tấn',
    img_caption_prefix: 'NHÂN XANH LÔ',
    img_caption_crop: 'VỤ MÙA 2025/2026',
    img_caption_right: 'KIỂM ĐỊNH Q-GRADER',
    cupping_title: 'Hồ Sơ Thử Nếm SCA',
    cup_fragrance: 'Hương thơm',
    cup_acidity: 'Vị chua',
    cup_body: 'Thể chất',
    cup_sweetness: 'Độ ngọt',
    m_cupping: 'Điểm Cupping',
    m_elevation: 'Độ cao',
    m_moisture: 'Độ ẩm',
    pack_title: 'Quy Cách Đóng Gói & Giao Nhận',
    pack_title_mobile: 'Quy Cách & Giao Nhận',
    pack_std_label: 'Quy cách tiêu chuẩn',
    pack_fcl_label: "Tải trọng Container (20' FCL)",
    pack_fcl_label_mobile: "Container 20' FCL",
    pack_lcl_label: 'Đơn thử nghiệm (LCL Air/Sea)',
    pack_port_label: 'Cảng xếp hàng & Lead Time',
    pack_port_label_mobile: 'Cảng xếp hàng',
    btn_rfq: 'Yêu cầu Báo giá Chính thức (RFQ)',
    btn_rfq_mobile: 'Yêu cầu Báo giá (RFQ)',
    btn_add_300g: 'Thêm Mẫu 300g',
    tech_eyebrow: 'Bảng Thông Số Kỹ Thuật',
    tech_title: 'Chỉ Tiêu Chất Lượng Hạt Nhân & Hải Quan',
    tech_title_mobile: 'Thông Số Kỹ Thuật',
    tech_note: 'KÈM COA & CHỨNG THƯ KIỂM DỊCH THỰC VẬT',
    th_param: 'Chỉ tiêu',
    th_spec: 'Thông số cam kết',
    th_method: 'Phương pháp / Tiêu chuẩn',
    td_hs_label: 'Mã HS (Hệ thống hài hòa)',
    td_hs_label_mobile: 'Mã HS',
    td_var_label: 'Giống & Vùng nguyên liệu',
    td_screen_label: 'Kích cỡ sàng',
    td_moist_label: 'Độ ẩm & Hoạt độ nước',
    td_moist_label_mobile: 'Độ ẩm / Aw',
    td_def_label: 'Dung sai lỗi hạt (SCA Green)',
    td_def_label_mobile: 'Lỗi hạt (SCA)',
    td_moq_label: 'MOQ & Tùy chọn đóng gói',
    rfq_eyebrow: 'Yêu Cầu Báo Giá (RFQ)',
    rfq_title: 'Nhận Báo Giá FOB / CIF Trong 24 Giờ',
    rfq_title_mobile: 'Nhận Giá FOB / CIF Trong 24H',
    rfq_desc:
      'Giá xuất khẩu cập nhật hàng ngày theo sàn kỳ hạn ICE Arabica / London Robusta và cước tàu container. Gửi sản lượng dự kiến và cảng đích để nhận Proforma Offer chính thức.',
    rfq_docs_title: 'Bộ Chứng Từ Xuất Khẩu Bao Gồm',
    rfq_doc1: '• Chứng nhận Xuất xứ (C/O) & Kiểm dịch thực vật',
    rfq_doc2: '• Mẫu trước giao hàng (PSS) & Giám định SGS / Cafecontrol',
    rfq_doc3: '• Thanh toán: T/T 30/70 hoặc L/C không hủy ngang trả ngay',
    f_company: 'Tên Công Ty / Nhà Rang',
    p_company_rfq: 'VD: Công ty TNHH Cà phê Rang Xay ABC',
    f_email: 'Email Doanh Nghiệp',
    f_volume: 'Sản Lượng Dự Kiến (Tấn / Container)',
    f_volume_short: 'Sản Lượng Dự Kiến',
    vol_options: [
      "1 x 20' FCL (19.2 Tấn)",
      "2–5 x 20' FCL (38.4 – 96 Tấn)",
      "1 x 40' HC (21.6 Tấn)",
      'Đơn LCL thử nghiệm (300 kg – 2,000 kg)',
    ],
    f_incoterms: 'Điều Kiện Giao & Cảng Đích',
    p_incoterms: 'VD: CIF Hamburg / FOB Cát Lái',
    f_notes: 'Ghi Chú Đóng Gói & Kiểm Định',
    p_notes: 'Ghi rõ yêu cầu túi GrainPro, in bao bì riêng, giám định SGS hoặc tháng giao hàng...',
    btn_submit_rfq: 'Gửi Yêu Cầu Báo Giá',
    fp_hero_title: 'Quy Mô, An Toàn Thực Phẩm & Năng Lực Cung Ứng Quanh Năm',
    fp_hero_title_mobile: 'Quy Mô, An Toàn Thực Phẩm & Cung Ứng Quanh Năm',
    fp_hero_desc:
      'Đáp ứng các tiêu chuẩn khắt khe nhất của thị trường EU, Mỹ và Nhật Bản. Nhà máy sơ chế ướt tại Lâm Đồng và trung tâm xay xát xuất khẩu tại Bình Dương bảo đảm nguồn cung cà phê nhân xanh truy xuất nguồn gốc, không lỗi quanh năm.',
    fp_hero_desc_mobile:
      'Nhà máy Lâm Đồng & Bình Dương đáp ứng chuẩn EU, Mỹ và Nhật Bản với nguồn cung truy xuất nguồn gốc, không lỗi quanh năm.',
    fp_hero_cta: 'Đặt Lịch Khảo Sát Nhà Máy',
    m1_label: 'Công Suất Xuất Khẩu / Năm',
    m1_label_mobile: 'Công suất/Năm',
    m1_val: '12,000 Tấn',
    m1_sub: "~625 container 20' FCL xuất khẩu mỗi năm",
    m2_label: 'Kho Kiểm Soát Ẩm',
    m2_label_mobile: 'Kho kiểm ẩm',
    m2_sub: 'Kho lạnh điều tiết độ ẩm <60% RH',
    m3_label: 'Độ Chính Xác Bắn Màu',
    m3_label_mobile: 'Bắn màu Sortex',
    m3_sub: 'Camera UV & InGaAs kép Buhler Sortex',
    m4_label: 'Mạng Lưới Nông Hộ',
    m4_label_mobile: 'Nông hộ liên kết',
    m4_sub: 'Hợp tác trực tiếp tại 3 tỉnh Tây Nguyên',
    qc_eyebrow: 'Quy Trình Kiểm Soát Chất Lượng',
    qc_eyebrow_mobile: 'Quy Trình Kiểm Soát',
    qc_title: 'Từ Thu Hái Quả Chín Đến Niêm Phong Container',
    qc_title_mobile: 'Từ Thu Hái Đến Niêm Phong Container',
    qc1_title: 'Tuyển Chọn Quả Chín (>95% Đỏ) & Xát Vỏ Tuần Hoàn',
    qc1_title_mobile: 'Tuyển Chọn Quả Chín (>95%)',
    qc1_desc:
      'Kiểm tra độ đường Brix và rửa bằng nước suối núi hệ thống tuần hoàn khép kín, không xả thải ra sông.',
    qc1_desc_mobile: 'Kiểm tra độ đường Brix, xát ướt tuần hoàn không xả thải.',
    qc2_title: 'Nhà Kính Năng Lượng Mặt Trời & Phơi Giàn Cao',
    qc2_title_mobile: 'Phơi Giàn Cao & Nhà Kính',
    qc2_desc: 'Phơi chậm 14–24 ngày đạt độ ẩm 11.5% giúp hoạt độ nước đồng đều (<0.58 aw).',
    qc2_desc_mobile: 'Phơi chậm 14–24 ngày đạt độ ẩm chuẩn 11.5% (<0.58 aw).',
    qc3_title: 'Sàng Trọng Lực & Bắn Màu Quang Học Buhler Sortex',
    qc3_title_mobile: 'Bắn Màu Quang Học Sortex',
    qc3_desc: 'Loại bỏ hoàn toàn hạt đen, chua, sâu đục và tạp chất trước khi phân sàng (S16 / S18).',
    qc3_desc_mobile: 'Loại bỏ hạt lỗi, tạp chất trước khi phân sàng S16/S18.',
    qc4_title: 'Phòng Lab Q-Grader & Mẫu Trước Giao Hàng (PSS)',
    qc4_title_mobile: 'Thử Nếm Q-Grader & PSS',
    qc4_desc:
      'Mỗi lô 19.2 tấn đều được rang mẫu trên máy Probat và thử nếm theo chuẩn SCA/CQI trước khi gửi khách hàng duyệt.',
    qc4_desc_mobile: 'Rang mẫu Probat & thử nếm SCA/CQI cho từng lô 19.2 tấn.',
    lab_eyebrow: 'Phòng Lab Q-Grader Nội Bộ',
    lab_eyebrow_mobile: 'Phòng Lab Q-Grader',
    lab_title: '3 Chuyên Gia Q-Arabica & Q-Robusta',
    lab_desc: 'Mẫu thử trước giao hàng được gửi chuyển phát nhanh DHL Express trong vòng 48 giờ.',
    lab_desc_mobile: 'Gửi mẫu thử qua DHL Express trong 48 giờ.',
    pack_eyebrow: 'Đóng Gói Xuất Khẩu',
    pack_card_title: 'Túi Kín Khí GrainPro + Bao Đay 60kg / Big Bag',
    pack_card_title_mobile: 'GrainPro + Bao Đay 60kg / Big Bag',
    pack_card_desc:
      'Lớp lót chống ẩm giữ trọn độ tươi của hạt nhân xanh suốt hành trình đường biển 35 ngày.',
    pack_card_desc_mobile: 'Giữ trọn độ tươi của hạt nhân xanh suốt 35 ngày đi biển.',
    cert_eyebrow: 'An Toàn Thực Phẩm & Chứng Nhận Quốc Tế',
    cert_eyebrow_mobile: 'Chứng Nhận Quốc Tế',
    cert_title: 'Tiêu Chuẩn Tuân Thủ Xuất Khẩu',
    cert_eudr: 'SẴN SÀNG DỮ LIỆU ĐA GIÁC TRUY XUẤT EU EUDR',
    c1_title: 'Quản Lý An Toàn Thực Phẩm',
    c1_desc: 'Đánh giá độc lập hàng năm bởi SGS cho toàn bộ dây chuyền & kho bãi.',
    c1_desc_mobile: 'Đánh giá SGS hàng năm, kiểm soát OTA & dư lượng thuốc BVTV.',
    c2_title: 'Kiểm Soát Điểm Tới Hạn',
    c2_desc: 'Kiểm nghiệm nghiêm ngặt Ochratoxin A (OTA) & dư lượng thuốc BVTV.',
    c3_title: 'GPS Không Phá Rừng',
    c3_desc: 'Dữ liệu định vị đa giác (Polygon) cho từng lô vườn nông hộ liên kết.',
    c3_desc_mobile: 'Dữ liệu đa giác (Polygon) không phá rừng cho từng lô vườn.',
    c4_title: 'Đăng Ký Xuất Khẩu Hoa Kỳ',
    c4_desc: 'Thông quan thuận lợi tại các cảng Bờ Đông & Bờ Tây Hoa Kỳ.',
    sb_eyebrow: 'Gửi Mẫu Thử & Báo Giá Xuất Khẩu',
    sb_eyebrow_mobile: 'Gửi Mẫu Thử & Báo Giá',
    sb_title_prefix: 'Giỏ Mẫu Thử Cà Phê Nhân Xanh',
    sb_title_suffix: 'Lô',
    sb_title_mobile_prefix: 'Giỏ Mẫu Thử Cà Phê',
    sb_badge: 'DHL EXPRESS AIR • GỬI TRONG 48H',
    sb_empty_title: 'Chưa có lô cà phê nào trong Giỏ mẫu',
    sb_empty_desc: 'Chọn các lô Arabica hoặc Fine Robusta ở trang Vùng trồng để thêm mẫu thử 300g miễn phí.',
    sb_empty_cta: 'Xem Các Lô Hàng Hiện Có',
    sb_add_more: '+ Thêm lô khác vào Giỏ mẫu',
    policy_title: 'Miễn Phí Mẫu Nhân Xanh Cho Đối Tác Nhập Khẩu',
    policy_title_mobile: 'Miễn Phí Mẫu Nhân Xanh B2B',
    policy_desc:
      'Tặng miễn phí tối đa 3 x 300g mẫu cà phê nhân xanh cho các xưởng rang và nhà nhập khẩu thương mại. Cung cấp mã tài khoản DHL/FedEx hoặc thanh toán phí chuyển phát đồng giá ($45 USD, khấu trừ trực tiếp vào đơn FCL đầu tiên).',
    policy_desc_mobile:
      'Miễn phí tối đa 3 x 300g mẫu nhân xanh cho xưởng rang & nhà nhập khẩu (khấu trừ phí ship $45 vào đơn FCL đầu tiên).',
    aside_title: 'Thông Tin Gửi Mẫu & Báo Giá',
    aside_title_mobile: 'Thông Tin Gửi Mẫu',
    aside_total_prefix: 'Tổng',
    f_contact: 'Công Ty & Người Liên Hệ',
    p_contact: 'VD: Nguyễn Minh — Cà phê Rang Xay Sài Gòn',
    f_addr: 'Địa Chỉ Nhận Mẫu & Quốc Gia',
    f_addr_mobile: 'Địa Chỉ Nhận Mẫu',
    p_addr: 'Số nhà, Thành phố, Mã bưu điện, Quốc gia',
    f_vol: 'Sản Lượng Nhập Dự Kiến',
    sb_vol_options: [
      "1 x 20' FCL (19.2 Tấn) / Quý",
      "3–5 x 20' FCL / Năm",
      'Đơn LCL (300 kg – 1,500 kg)',
    ],
    f_courier: 'Tài Khoản DHL / FedEx (Không bắt buộc)',
    p_courier: 'Nhập mã tài khoản hoặc chọn thanh toán cước',
    btn_dispatch: 'Gửi Yêu Cầu Mẫu & Nhận Giá FOB',
    ct_eyebrow: 'Phòng Thương Mại Quốc Tế • Liên Hệ Xuất Khẩu',
    ct_eyebrow_mobile: 'Liên Hệ Xuất Khẩu B2B',
    ct_title: 'Văn Phòng Xuất Khẩu & Khảo Sát Nhà Máy',
    ct_title_mobile: 'Văn Phòng Xuất Khẩu & Nhà Máy',
    ct_desc:
      'Kết nối trực tiếp với văn phòng xuất khẩu tại TP. Hồ Chí Minh để trao đổi hợp đồng container FOB/CIF, gia công nhãn riêng hoặc đặt lịch thử nếm tại vùng nguyên liệu Lâm Đồng.',
    ct_desc_mobile:
      'Trao đổi hợp đồng FOB/CIF, gia công nhãn riêng hoặc đặt lịch thử nếm tại Lâm Đồng.',
    hq_eyebrow: 'Trụ Sở & Văn Phòng Xuất Khẩu',
    hq_eyebrow_mobile: 'Văn Phòng TP. Hồ Chí Minh',
    hq_title: 'Văn Phòng Giao Dịch TP. Hồ Chí Minh',
    hq_addr: '128 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh, Việt Nam',
    hq_addr_mobile: '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
    hq_port: 'Cảng xếp hàng: Cát Lái (VNSGN)',
    mill_eyebrow: 'Nhà Máy Sơ Chế Ướt & Phòng Lab Q-Grader',
    mill_eyebrow_mobile: 'Nhà Máy & Phòng Lab Cầu Đất',
    mill_title: 'Cơ Sở Cao Nguyên Cầu Đất',
    mill_addr: 'Xã Xuân Trường, TP. Đà Lạt, Tỉnh Lâm Đồng (Độ cao 1,550m ASL)',
    mill_addr_mobile: 'Xã Xuân Trường, Đà Lạt, Lâm Đồng (1,550m)',
    mill_hours: 'Tiếp đoàn thử nếm: Thứ 2–Thứ 7, 08:30–17:00 ICT',
    cred_eyebrow: 'Pháp Lý & Thanh Toán Xuất Khẩu',
    cred_eyebrow_mobile: 'Pháp Lý & Thanh Toán',
    cred_tax: 'Thành viên VICOFA • Mã số thuế: 0318492011',
    cred_pay: 'Thanh toán: T/T 30/70, CAD, hoặc L/C không hủy ngang',
    form_title: 'Gửi Yêu Cầu Xuất Khẩu',
    form_sub: 'Phản hồi trong vòng 12 giờ làm việc từ đội ngũ quản lý xuất khẩu song ngữ Việt – Anh.',
    form_sub_mobile: 'Phản hồi trong 12 giờ làm việc (Việt – Anh).',
    f_name: 'Họ và Tên',
    p_name: 'Nhập họ tên của bạn',
    f_company_contact: 'Tên Công Ty',
    p_company_contact: 'Xưởng rang hoặc Đơn vị nhập khẩu',
    f_email_work: 'Email Công Việc',
    f_topic: 'Chủ Đề Liên Hệ',
    ct_topics: [
      'Hợp đồng Container FCL (FOB / CIF)',
      'Khảo sát Nhà máy & Vùng trồng',
      'Bắn màu & Đóng gói OEM theo yêu cầu',
      'Hồ sơ EUDR & Chứng nhận Quốc tế',
    ],
    f_msg: 'Nội Dung Chi Tiết',
    p_msg: 'Chia sẻ dòng cà phê mục tiêu (Robusta/Arabica), cảng đích và thời gian giao hàng dự kiến...',
    btn_send: 'Gửi Yêu Cầu',
    btn_send_mobile: 'Gửi Yêu Cầu',
    err_required: 'Vui lòng điền đầy đủ các trường thông tin bắt buộc.',
    err_email: 'Vui lòng nhập địa chỉ email doanh nghiệp hợp lệ.',
    err_empty_box: 'Giỏ mẫu đang trống. Vui lòng chọn ít nhất 1 lô cà phê.',
    rfq_success_title: 'Đã Ghi Nhận Yêu Cầu Báo Giá (RFQ)',
    rfq_success_desc:
      'Đội ngũ xuất khẩu sẽ gửi Proforma Offer (FOB/CIF) và báo cáo Q-Grader mới nhất qua email trong vòng 24 giờ.',
    sb_success_title: 'Đã Xác Nhận Đơn Gửi Mẫu Thử B2B',
    sb_success_desc:
      'Phòng Lab Q-Grader đang đóng gói túi hút chân không và chuẩn bị vận đơn DHL Express trong 48 giờ tới.',
    ct_success_title: 'Đã Gửi Yêu Cầu Đến Văn Phòng Xuất Khẩu',
    ct_success_desc:
      'Quản lý xuất khẩu phụ trách thị trường của bạn sẽ phản hồi qua email hoặc WhatsApp trong 12 giờ làm việc.',
    btn_new_request: 'Tạo yêu cầu khác',
    toast_added_sample: 'Đã thêm vào Giỏ mẫu:',
    toast_already_in_box: 'Lô đã có trong Giỏ mẫu:',
    toast_removed_sample: 'Đã xóa khỏi Giỏ mẫu:',
    toast_view_box: 'Mở Giỏ mẫu',
  },
  en: {
    nav_origins: 'Origins & Lots',
    nav_spec: 'B2B Lot Spec',
    nav_factory: 'Factory & QC',
    nav_contact: 'Contact',
    nav_contact_mobile: 'Contact Export',
    nav_sample_box: 'Sample Box',
    hero_badge: '2025/2026 New Crop • Direct Origin',
    hero_badge_mobile: '2025/2026 New Crop',
    hero_title: 'Vietnamese Basalt Green Coffee For Global Roasters',
    hero_desc:
      'Direct-origin Fine Robusta and Specialty Arabica from Lam Dong & Dak Lak highlands. Optical-sorted, Q-Grader verified, and container-ready for international importers.',
    hero_desc_mobile:
      'Direct-origin Fine Robusta and Specialty Arabica from Lam Dong & Dak Lak highlands. Optical-sorted, Q-Grader verified, and container-ready.',
    hero_cta_primary: 'Inspect B2B Lot Specs & RFQ',
    hero_cta_primary_mobile: 'Inspect Specs & RFQ',
    hero_cta_secondary: 'Factory Capabilities',
    metric_cupping: 'Top Cupping Score',
    metric_cupping_short: 'Cupping',
    metric_elevation: 'Peak Elevation',
    metric_elevation_short: 'Elevation',
    metric_capacity: 'Export Capacity',
    metric_capacity_short: 'Capacity',
    origin_label: 'Featured Origin',
    origin_label_short: 'Featured Origin',
    origin_name: 'Cau Dat, Lam Dong — Red Basalt Soil',
    origin_name_short: 'Cau Dat, Lam Dong',
    lots_eyebrow: 'Current Harvest Lots',
    lots_title: 'Specialty Arabica & Fine Robusta',
    lots_subtitle:
      'Every lot is lab-tested for moisture (11.5–12.0%), defect count, and SCA/CQI cupping score prior to container allocation.',
    lots_subtitle_mobile:
      'Lab-tested for moisture (11.5–12.0%), defect count, and SCA/CQI cupping score prior to loading.',
    spec_elevation: 'Elevation',
    spec_process: 'Process',
    spec_screen: 'Screen',
    btn_view_rfq: 'View Spec & RFQ',
    btn_view_rfq_mobile: 'Spec & RFQ',
    btn_add_sample: '+ Sample',
    btn_add_sample_mobile: '+ Sample',
    btn_in_sample_box: 'In Box',
    factory_eyebrow: 'Factory & Food Safety',
    factory_title: 'Precision Milling & Year-Round Supply',
    factory_desc:
      'Our Lam Dong & Binh Duong facilities combine Buhler Sortex optical sorters, 3,500 m² climate-controlled storage, and an on-site Q-Grader cupping lab—ensuring consistent screen uniformity and zero-defect compliance for EU, US, and Japanese importers.',
    factory_desc_mobile:
      'Lam Dong & Binh Duong plants feature Buhler Sortex sorters, 3,500 m² climate storage, and an in-house Q-Lab.',
    factory_cta: 'Explore Factory Profile',
    footer_about:
      'Direct B2B Vietnamese green coffee exporter. FOB Ho Chi Minh (Cat Lai) & CIF worldwide. Specializing in Fine Robusta & Specialty Highland Arabica.',
    footer_about_mobile:
      'Direct B2B Vietnamese green coffee exporter. FOB Ho Chi Minh (Cat Lai) & CIF worldwide.',
    footer_nav: 'Navigation',
    footer_spec: 'B2B Lot Specification',
    footer_factory: 'Factory & Capabilities',
    footer_desk: 'Export Desk',
    footer_desk_short: 'Export Desk',
    footer_address: 'District 1, Ho Chi Minh City, Vietnam',
    lot_selector_label: 'Inspect Export Lot:',
    lot_status_prefix: 'Ready For Export •',
    lot_status_suffix: 'MT Available',
    img_caption_prefix: 'GREEN BEAN LOT',
    img_caption_crop: 'CROP 2025/2026',
    img_caption_right: 'Q-GRADER VERIFIED',
    cupping_title: 'SCA Cupping Profile',
    cup_fragrance: 'Fragrance',
    cup_acidity: 'Acidity',
    cup_body: 'Body',
    cup_sweetness: 'Sweetness',
    m_cupping: 'Cupping Score',
    m_elevation: 'Elevation',
    m_moisture: 'Moisture',
    pack_title: 'Export Logistics & Packaging',
    pack_title_mobile: 'Logistics & Packaging',
    pack_std_label: 'Standard Packaging',
    pack_fcl_label: "Container Load (20' FCL)",
    pack_fcl_label_mobile: "Container 20' FCL",
    pack_lcl_label: 'Trial Order (LCL Air/Sea)',
    pack_port_label: 'Loading Port & Lead Time',
    pack_port_label_mobile: 'Loading Port',
    btn_rfq: 'Request Formal Quote (RFQ)',
    btn_rfq_mobile: 'Request Formal Quote (RFQ)',
    btn_add_300g: 'Add 300g Sample',
    tech_eyebrow: 'Technical Data Sheet',
    tech_title: 'Green Bean Quality & Customs Specifications',
    tech_title_mobile: 'Technical Specifications',
    tech_note: 'COA & PHYTOSANITARY INCLUDED PER SHIPMENT',
    th_param: 'Parameter',
    th_spec: 'Specification',
    th_method: 'Testing Method',
    td_hs_label: 'HS Code (Harmonized System)',
    td_hs_label_mobile: 'HS Code',
    td_var_label: 'Botanical Variety & Origin',
    td_screen_label: 'Screen Size',
    td_moist_label: 'Moisture & Water Activity',
    td_moist_label_mobile: 'Moisture / Aw',
    td_def_label: 'Defects Tolerance (SCA Green)',
    td_def_label_mobile: 'Defects (SCA)',
    td_moq_label: 'MOQ & Packaging Options',
    rfq_eyebrow: 'Request For Quote',
    rfq_title: 'Get FOB / CIF Pricing Within 24 Hours',
    rfq_title_mobile: 'Get FOB / CIF Pricing in 24H',
    rfq_desc:
      'Pricing fluctuates daily with ICE Arabica / London Robusta futures and container freight rates. Submit your target volume and destination port for an official Proforma Offer.',
    rfq_docs_title: 'Included Export Documents',
    rfq_doc1: '• Certificate of Origin (C/O) & Phytosanitary',
    rfq_doc2: '• Pre-Shipment Sample (PSS) & SGS / Cafecontrol Inspection',
    rfq_doc3: '• Payment Terms: T/T 30/70 or Irrevocable L/C at sight',
    f_company: 'Company / Roastery Name',
    p_company_rfq: 'e.g. Nordic Coffee Roasters AB',
    f_email: 'Business Email',
    f_volume: 'Estimated Volume (MT / Containers)',
    f_volume_short: 'Estimated Volume',
    vol_options: [
      "1 x 20' FCL (19.2 MT)",
      "2–5 x 20' FCL (38.4 – 96 MT)",
      "1 x 40' HC (21.6 MT)",
      'Trial LCL Order (300 kg – 2,000 kg)',
    ],
    f_incoterms: 'Incoterms & Destination Port',
    p_incoterms: 'e.g. CIF Hamburg / FOB Cat Lai',
    f_notes: 'Packaging & Inspection Notes',
    p_notes: 'Specify GrainPro, custom stenciling, SGS inspection, or target shipment month...',
    btn_submit_rfq: 'Submit RFQ Request',
    fp_hero_title: 'Scale, Food Safety & Year-Round Export Reliability',
    fp_hero_title_mobile: 'Scale, Food Safety & Year-Round Export Reliability',
    fp_hero_desc:
      'Built to meet strict EU, US, and Japanese import tolerances. Our Lam Dong wet-mill and Binh Duong dry-milling export hub guarantee traceable, defect-free green coffee containers year-round.',
    fp_hero_desc_mobile:
      'Lam Dong & Binh Duong facilities meet strict EU, US, and Japanese standards with traceable, defect-free supply.',
    fp_hero_cta: 'Schedule Mill Audit',
    m1_label: 'Annual Export Capacity',
    m1_label_mobile: 'Annual Capacity',
    m1_val: '12,000 MT',
    m1_sub: "~625 x 20' FCL containers shipped annually",
    m2_label: 'Climate-Controlled Storage',
    m2_label_mobile: 'Climate Storage',
    m2_sub: 'Humidity-regulated <60% RH warehouse',
    m3_label: 'Optical Sorting Precision',
    m3_label_mobile: 'Optical Sortex',
    m3_sub: 'Dual Buhler Sortex UV & InGaAs cameras',
    m4_label: 'Partner Farm Network',
    m4_label_mobile: 'Partner Farms',
    m4_sub: 'Direct-trade highland growers in 3 provinces',
    qc_eyebrow: '5-Stage Quality Control',
    qc_eyebrow_mobile: 'Quality Control',
    qc_title: 'From Cherry Intake To Container Seal',
    qc_title_mobile: 'From Cherry Intake To Container Seal',
    qc1_title: 'Ripe Cherry Selection (>95% Red) & Eco-Pulping',
    qc1_title_mobile: 'Ripe Cherry Selection (>95%)',
    qc1_desc:
      'Brix-tested cherries washed in closed-loop mountain spring water systems with zero river discharge.',
    qc1_desc_mobile: 'Brix-tested, closed-loop mountain water eco-pulping.',
    qc2_title: 'Solar Greenhouse & Raised-Bed Drying',
    qc2_title_mobile: 'Solar Greenhouse Drying',
    qc2_desc: '14–24 day slow drying down to 11.5% moisture for uniform water activity (<0.58 aw).',
    qc2_desc_mobile: '14–24 day slow drying down to 11.5% moisture (<0.58 aw).',
    qc3_title: 'Gravity Table & Buhler Sortex Optical Sorting',
    qc3_title_mobile: 'Buhler Sortex Optical Sorting',
    qc3_desc: 'Removes black, sour, insect-damaged, and foreign matter before screen grading (S16 / S18).',
    qc3_desc_mobile: 'Removes defective beans before screen grading (S16/S18).',
    qc4_title: 'On-Site Q-Grader Lab & Pre-Shipment Sample (PSS)',
    qc4_title_mobile: 'Q-Grader Lab & PSS',
    qc4_desc:
      'Every 19.2 MT lot is roasted on Probat Sample Roasters and cupped to SCA/CQI protocols prior to buyer approval.',
    qc4_desc_mobile: 'Probat sample roasting & SCA/CQI cupping per 19.2 MT lot.',
    lab_eyebrow: 'In-House Q-Lab',
    lab_eyebrow_mobile: 'In-House Q-Lab',
    lab_title: '3 Certified Q-Arabica & Q-Robusta Graders',
    lab_desc: 'Pre-shipment samples dispatched via DHL Express within 48 hours of inquiry.',
    lab_desc_mobile: 'Pre-shipment samples dispatched via DHL within 48h.',
    pack_eyebrow: 'Export Packaging',
    pack_card_title: 'GrainPro Hermetic + 60kg Jute / Big Bag',
    pack_card_title_mobile: 'GrainPro + 60kg Jute / Big Bag',
    pack_card_desc: 'Moisture-sealed liners preserve green bean freshness across 35-day ocean transits.',
    pack_card_desc_mobile: 'Moisture-sealed liners preserve freshness across 35-day ocean transits.',
    cert_eyebrow: 'Food Safety & Sustainability',
    cert_eyebrow_mobile: 'International Compliance',
    cert_title: 'Verified Export Compliance',
    cert_eudr: 'EU EUDR TRACEABILITY POLYGONS READY',
    c1_title: 'Food Safety Management',
    c1_desc: 'Annual third-party SGS audit covering milling & storage.',
    c1_desc_mobile: 'Annual third-party SGS audit covering OTA & pesticide screening.',
    c2_title: 'Hazard Analysis Control',
    c2_desc: 'Strict Ochratoxin A (OTA) & pesticide residue screening.',
    c3_title: 'Deforestation-Free GPS',
    c3_desc: 'Polygon geolocation data for every partner farm lot.',
    c3_desc_mobile: 'Deforestation-free GPS polygon data for every partner farm.',
    c4_title: 'Prior Notice Registered',
    c4_desc: 'Seamless customs clearance for US East & West Coast ports.',
    sb_eyebrow: 'B2B Sample & Quote Dispatch',
    sb_eyebrow_mobile: 'Sample & Quote Dispatch',
    sb_title_prefix: 'Green Coffee Sample Box',
    sb_title_suffix: 'Lots',
    sb_title_mobile_prefix: 'Green Coffee Sample Box',
    sb_badge: 'DHL EXPRESS AIR • DISPATCH IN 48H',
    sb_empty_title: 'Your Sample Box Is Currently Empty',
    sb_empty_desc: 'Browse our current Arabica and Fine Robusta harvest lots to add complimentary 300g green coffee samples.',
    sb_empty_cta: 'Browse Harvest Lots',
    sb_add_more: '+ Add another lot to Sample Box',
    policy_title: 'Complimentary Green Samples For Verified Importers',
    policy_title_mobile: 'Complimentary B2B Samples',
    policy_desc:
      'Up to 3 x 300g green coffee samples are free of charge for commercial roasteries and importers. Provide your DHL/FedEx account number or pay flat-rate air courier ($45 USD, credited back on first FCL order).',
    policy_desc_mobile:
      'Up to 3 x 300g green samples free for roasteries & importers ($45 courier fee credited back on first FCL).',
    aside_title: 'Sample Dispatch & Quote',
    aside_title_mobile: 'Sample Dispatch',
    aside_total_prefix: 'Total',
    f_contact: 'Company & Contact Person',
    p_contact: 'e.g. Marco Rossi — Espresso Milano S.r.l.',
    f_addr: 'Shipping Address & Country',
    f_addr_mobile: 'Shipping Address',
    p_addr: 'Street, City, Postal Code, Country',
    f_vol: 'Target Commercial Volume',
    sb_vol_options: [
      "1 x 20' FCL (19.2 MT) / Quarter",
      "3–5 x 20' FCL / Year",
      'LCL Order (300 kg – 1,500 kg)',
    ],
    f_courier: 'DHL / FedEx Account (Optional)',
    p_courier: 'Enter courier account or request flat-rate link',
    btn_dispatch: 'Dispatch Sample Box & Request FOB Offer',
    ct_eyebrow: 'International Trade Desk',
    ct_eyebrow_mobile: 'B2B Export Desk',
    ct_title: 'Direct Export Desk & Mill Visits',
    ct_title_mobile: 'Export Office & Highland Mill',
    ct_desc:
      'Connect directly with our Ho Chi Minh City export desk for FOB/CIF container contracts, private-label green coffee sourcing, or origin cupping tours in Lam Dong.',
    ct_desc_mobile:
      'Connect for FOB/CIF container contracts, OEM sourcing, or cupping visits in Lam Dong.',
    hq_eyebrow: 'Headquarters & Export Desk',
    hq_eyebrow_mobile: 'Ho Chi Minh City Office',
    hq_title: 'Ho Chi Minh City Trade Office',
    hq_addr: '128 Nguyen Hue Blvd, Ben Nghe Ward, District 1, Ho Chi Minh City, Vietnam',
    hq_addr_mobile: '128 Nguyen Hue, District 1, Ho Chi Minh City',
    hq_port: 'Port of Loading: Cat Lai (VNSGN)',
    mill_eyebrow: 'Wet-Mill & Q-Grader Lab',
    mill_eyebrow_mobile: 'Cau Dat Mill & Q-Lab',
    mill_title: 'Cau Dat Highland Facility',
    mill_addr: 'Xuan Truong Commune, Da Lat City, Lam Dong Province (1,550m ASL)',
    mill_addr_mobile: 'Xuan Truong, Da Lat, Lam Dong (1,550m)',
    mill_hours: 'Buyer Cupping Visits: Mon–Sat, 08:30–17:00 ICT',
    cred_eyebrow: 'Trade & Banking Credentials',
    cred_eyebrow_mobile: 'Trade & Payment',
    cred_tax: 'VICOFA Member • Tax ID: 0318492011',
    cred_pay: 'Payment: T/T 30/70, CAD, or Irrevocable L/C at sight',
    form_title: 'Send Export Inquiry',
    form_sub: 'Response within 12 business hours from our bilingual EN/VI trade managers.',
    form_sub_mobile: 'Response within 12 business hours (EN / VI).',
    f_name: 'Full Name',
    p_name: 'Your name',
    f_company_contact: 'Company Name',
    p_company_contact: 'Roastery or Importer Ltd.',
    f_email_work: 'Work Email',
    f_topic: 'Inquiry Type',
    ct_topics: [
      'FCL Container Contract (FOB / CIF)',
      'Factory & Origin Mill Audit',
      'Optical Sorting & OEM Packaging',
      'EUDR Traceability & Certificates',
    ],
    f_msg: 'Message',
    p_msg: 'Share your target coffee grade (Robusta/Arabica), destination port, and timeline...',
    btn_send: 'Send Trade Inquiry',
    btn_send_mobile: 'Send Inquiry',
    err_required: 'Please complete all required fields before submitting.',
    err_email: 'Please enter a valid business email address.',
    err_empty_box: 'Your Sample Box is empty. Please add at least 1 coffee lot.',
    rfq_success_title: 'RFQ Request Registered',
    rfq_success_desc:
      'Our export desk will send an official Proforma Offer (FOB/CIF) and latest Q-Grader lab sheet within 24 hours.',
    sb_success_title: 'Sample Box Dispatch Confirmed',
    sb_success_desc:
      'Our Q-Lab is vacuum-sealing your green coffee samples for DHL Express air dispatch within 48 hours.',
    ct_success_title: 'Export Inquiry Received',
    ct_success_desc:
      'Your regional export manager will reply via email or WhatsApp within 12 business hours.',
    btn_new_request: 'Submit Another Request',
    toast_added_sample: 'Added to Sample Box:',
    toast_already_in_box: 'Already in Sample Box:',
    toast_removed_sample: 'Removed from Sample Box:',
    toast_view_box: 'Open Sample Box',
  },
};
