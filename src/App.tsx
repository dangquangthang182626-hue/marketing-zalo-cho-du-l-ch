import React from 'react';
import { 
  ArrowRight, 
  Check, 
  MessageSquare, 
  Bot, 
  BarChart3, 
  Settings, 
  Shield, 
  Zap, 
  Users, 
  Clock, 
  Mail, 
  Phone,
  ChevronDown,
  TrendingUp,
  Search,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';

const Nav = () => {
  const { openModal } = React.useContext(ModalContext);
  return (
    <nav className="glass-nav px-6 md:px-12 h-20 flex items-center justify-between">
      <div className="flex items-center gap-12">
        <div className="font-display text-2xl font-extrabold text-primary tracking-tight">
          MKT Software
        </div>
        <div className="hidden lg:flex items-center gap-8">
          <a href="#solutions" className="font-semibold text-primary border-b-2 border-primary pb-1">Giải pháp</a>
          <a href="#features" className="font-medium text-text-muted hover:text-primary transition-colors">Tính năng</a>
          <a href="#process" className="font-medium text-text-muted hover:text-primary transition-colors">Quy trình</a>
          <a href="#pricing" className="font-medium text-text-muted hover:text-primary transition-colors">Bảng giá</a>
          <a href="#faq" className="font-medium text-text-muted hover:text-primary transition-colors">Hỏi đáp</a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="hidden sm:block px-6 py-2 font-semibold text-text-muted hover:text-primary">Đăng nhập</button>
        <button onClick={openModal} className="px-6 py-3 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
          Bắt đầu ngay
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { openModal } = React.useContext(ModalContext);
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 w-full py-12 md:py-24">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full w-fit">
            <Zap size={14} className="fill-current" />
            <span className="text-xs font-bold uppercase tracking-widest">Tự động hóa Du lịch 2.0</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
            Tự động hóa hành trình <span className="text-primary italic">khách du lịch</span> trên Zalo.
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-lg leading-relaxed">
            Tăng tỷ lệ chuyển đổi và chăm sóc khách hàng tự động với giải pháp MKT Software. Kết nối trực tiếp, phản hồi tức thì, cá nhân hóa trải nghiệm.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button onClick={openModal} className="px-10 py-5 bg-primary text-white rounded-2xl font-bold text-lg flex items-center gap-3 shadow-xl shadow-primary/30 hover:shadow-2xl hover:-translate-y-1 transition-all">
              Bắt đầu ngay <ArrowRight size={20} />
            </button>
            <button onClick={openModal} className="px-10 py-5 border-2 border-outline text-text-main rounded-2xl font-bold text-lg hover:bg-white transition-all">
              Xem Demo
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative h-full min-h-[400px] flex items-center justify-center lg:justify-end"
        >
          <div className="absolute inset-0 bg-primary/5 rounded-[3rem] rotate-3 scale-105" />
          <div className="relative z-10 w-full max-w-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1512446816042-444d641267d4?q=80&w=2670&auto=format&fit=crop" 
              alt="Travel Interface" 
              className="w-full aspect-[4/5] object-cover rounded-[3rem] shadow-2xl"
            />
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-5 border border-black/5"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-white shadow-lg shadow-secondary/20">
                <TrendingUp size={28} />
              </div>
              <div>
                <div className="font-bold text-xl">+40%</div>
                <div className="text-sm text-text-muted font-medium">Chỉ số chuyển đổi</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Challenges = () => {
  const challenges = [
    {
      icon: <Clock className="text-secondary" size={40} />,
      title: "Bỏ lỡ khách hàng tiềm năng",
      desc: "Không phản hồi kịp thời các tin nhắn Zalo khiến khách hàng tìm đến đối thủ cạnh tranh."
    },
    {
      icon: <Users className="text-secondary" size={40} />,
      title: "Thiếu dữ liệu cá nhân hóa",
      desc: "Khách hàng nhận được thông tin đại trà, không phù hợp với nhu cầu và sở thích cá nhân."
    },
    {
      icon: <Settings className="text-secondary" size={40} />,
      title: "Vận hành thủ công quá tải",
      desc: "Đội ngũ chăm sóc khách hàng mệt mỏi với các thao tác lặp đi lặp lại hàng ngày."
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Thách thức trong ngành du lịch</h2>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {challenges.map((c, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 rounded-[2rem] border border-outline/30 hover:border-secondary hover:shadow-xl hover:shadow-secondary/5 transition-all group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">{c.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{c.title}</h3>
              <p className="text-text-muted leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Solutions = () => {
  const solutions = [
    {
      icon: <MessageSquare size={32} />,
      title: "Chatbot 24/7",
      desc: "Trả lời tin nhắn khách hàng ngay lập tức bất kể thời điểm.",
      color: "bg-primary text-white"
    },
    {
      icon: <Globe size={32} />,
      title: "Mass Message",
      desc: "Gửi thông báo khuyến mãi hàng loạt chỉ trong 1 click.",
      color: "bg-white border border-outline text-primary"
    },
    {
      icon: <Bot size={32} />,
      title: "AI Tư Vấn",
      desc: "Gợi ý tour phù hợp dựa trên hành vi khách hàng.",
      color: "bg-white border border-outline text-primary"
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Báo cáo real-time",
      desc: "Theo dõi hiệu quả chiến dịch marketing từng phút.",
      color: "bg-secondary text-white"
    }
  ];

  return (
    <section id="solutions" className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
          {solutions.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-[2rem] flex flex-col justify-between h-64 shadow-xl shadow-black/5 ${s.color} ${i % 2 === 0 ? 'mt-8' : ''}`}
            >
              <div className="p-3 bg-white/10 w-fit rounded-xl backdrop-blur-sm">{s.icon}</div>
              <div>
                <h4 className="text-xl font-bold mb-2">{s.title}</h4>
                <p className="text-sm opacity-80">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="space-y-10">
          <div className="space-y-6">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Giải pháp của chúng tôi</span>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Đột phá công nghệ Zalo Automation.</h2>
            <p className="text-lg text-text-muted">MKT Software cung cấp hệ sinh thái công cụ mạnh mẽ, giúp doanh nghiệp lữ hành làm chủ kênh truyền thông Zalo một cách chuyên nghiệp và hiệu quả nhất.</p>
          </div>
          <div className="space-y-6">
            {[
              { t: "Quản lý đa tài khoản tập trung", d: "Không còn nỗi lo chuyển đổi tài khoản thủ công mất thời gian." },
              { t: "Bảo mật dữ liệu tuyệt đối", d: "Hệ thống mã hóa chuẩn doanh nghiệp, an toàn thông tin khách hàng." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary">
                  <Check size={18} />
                </div>
                <div>
                  <h5 className="font-bold text-lg">{item.t}</h5>
                  <p className="text-text-muted">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => (
  <section id="process" className="section-padding bg-primary/5">
    <div className="max-w-5xl mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <div className="sticky top-32 space-y-6">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Quy trình triển khai tinh gọn</h2>
            <p className="text-lg text-text-muted">Chỉ mất 3 bước để hệ thống của bạn bắt đầu tự động hóa hoàn toàn trên Zalo.</p>
          </div>
        </div>
        <div className="md:w-2/3 space-y-12">
          {[
            { n: "01", t: "Kết nối API Zalo", d: "Đội ngũ kỹ thuật hỗ trợ kết nối tài khoản Zalo OA của doanh nghiệp vào hệ thống MKT chỉ trong vài phút." },
            { n: "02", t: "Thiết lập kịch bản", d: "Tạo các luồng tin nhắn tự động: Chào mừng khách mới, xác nhận đặt tour, nhắc lịch khởi hành..." },
            { n: "03", t: "Vận hành & Tối ưu", d: "Theo dõi hiệu suất qua báo cáo trực quan và điều chỉnh kịch bản để đạt hiệu quả chuyển đổi cao nhất." }
          ].map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex gap-8 relative pb-12 last:pb-0"
            >
              <div className="hidden sm:block absolute left-[21px] top-10 bottom-0 w-0.5 bg-primary/20 last:hidden" />
              <div className="relative z-10 w-12 h-12 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
                {i + 1}
              </div>
              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-black/5 flex-1 relative overflow-hidden group border border-outline/20">
                <span className="text-8xl font-black text-primary/5 absolute right-4 -top-4 select-none group-hover:scale-110 transition-transform">{s.n}</span>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{s.t}</h3>
                <p className="text-text-muted leading-relaxed relative z-10">{s.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="features" className="section-padding">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-20 tracking-tight">Tính năng vượt trội</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 min-h-[600px]">
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 md:row-span-2 bg-primary relative overflow-hidden rounded-[2.5rem] group p-12 flex flex-col justify-end"
        >
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?q=80&w=2670&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-700" 
            alt="Feature 1" 
          />
          <div className="relative z-10 space-y-4">
            <h3 className="text-4xl font-bold text-white">Automation Hub</h3>
            <p className="text-xl text-white/80 leading-relaxed max-w-md">Quản lý tập trung mọi tương tác trên hàng chục tài khoản Zalo đồng thời, đảm bảo không một khách hàng nào bị bỏ sót.</p>
          </div>
        </motion.div>
        
        <div className="md:col-span-2 bg-white border border-outline/30 rounded-[2.5rem] p-10 flex items-center gap-8 shadow-xl shadow-black/5 hover:border-primary transition-colors">
          <div className="p-5 bg-primary/10 rounded-3xl text-primary">
            <Search size={40} />
          </div>
          <div>
            <h4 className="text-2xl font-bold mb-2">Targeting thông minh</h4>
            <p className="text-text-muted leading-relaxed">Phân loại khách hàng theo sở thích tour, mức chi trả và địa điểm mong muốn.</p>
          </div>
        </div>

        <div className="bg-white border border-outline/30 rounded-[2.5rem] p-10 flex flex-col justify-between hover:border-primary transition-colors shadow-xl shadow-black/5">
          <Shield size={48} className="text-secondary" />
          <h4 className="text-2xl font-bold mt-8">Bảo mật cao</h4>
        </div>
        
        <div className="bg-secondary rounded-[2.5rem] p-10 flex flex-col justify-between hover:shadow-2xl hover:shadow-secondary/20 transition-all shadow-xl shadow-secondary/10">
          <Settings size={48} className="text-white" />
          <h4 className="text-2xl font-bold text-white mt-8">API Mở</h4>
        </div>
      </div>
    </div>
  </section>
);

const Pricing = () => {
  const { openModal } = React.useContext(ModalContext);
  const plans = [
    {
      name: "Gói 1 Năm",
      price: "8.0Tr",
      features: ["Tất cả tính năng Premium", "Hỗ trợ chuyên sâu", "Cập nhật miễn phí 1 năm", "Phù hợp cá nhân"],
      cta: "Đăng ký ngay",
      featured: false
    },
    {
      name: "Gói 10 Năm",
      price: "33.0Tr",
      features: ["Sở hữu lâu dài cực tiết kiệm", "AI Marketing đỉnh cao", "Hỗ trợ VIP 24/7", "Phù hợp doanh nghiệp"],
      cta: "Sở hữu ngay",
      featured: true
    },
    {
      name: "Doanh nghiệp",
      price: "Tùy chỉnh",
      features: ["Không giới hạn tài khoản", "Tùy chỉnh theo yêu cầu", "Quản lý tài khoản riêng biệt"],
      cta: "Liên hệ tư vấn",
      featured: false
    }
  ];

  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Gói giải pháp linh hoạt</h2>
          <p className="text-xl text-text-muted">Lựa chọn gói dịch vụ tiết kiệm và hiệu quả nhất cho doanh nghiệp của bạn.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`p-12 rounded-[3rem] border border-outline/30 flex flex-col space-y-10 relative transition-all duration-500 ${p.featured ? 'bg-white border-primary shadow-2xl scale-105 z-10' : 'bg-surface'}`}
            >
              {p.featured && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-xl shadow-primary/20">
                  Tiết kiệm nhất
                </div>
              )}
              <div className="space-y-4">
                <h3 className={`text-2xl font-black ${p.featured ? 'text-primary' : 'text-text-muted'}`}>{p.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-primary tracking-tighter">{p.price}</span>
                  {p.price !== 'Tùy chỉnh' && <span className="text-text-muted font-bold">/trọn gói</span>}
                </div>
              </div>
              <ul className="space-y-5">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 font-semibold text-text-main/80">
                    <Check size={20} className="text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button 
                onClick={openModal}
                className={`w-full py-5 rounded-2xl font-bold text-lg transition-all ${
                  p.featured 
                    ? 'bg-primary text-white shadow-xl shadow-primary/30 hover:scale-[1.02]' 
                    : 'border-2 border-outline text-text-main hover:bg-white'
                }`}
              >
                {p.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "Phần mềm có hỗ trợ quản lý nhiều tài khoản Zalo cùng lúc không?",
      a: "Có, MKT Software cho phép bạn quản lý hàng chục, thậm chí hàng trăm tài khoản Zalo tập trung trên một giao diện duy nhất, giúp tiết kiệm tối đa thời gian vận hành."
    },
    {
      q: "Dữ liệu khách hàng có được bảo mật không?",
      a: "Hoàn toàn bảo mật. Chúng tôi sử dụng các chuẩn mã hóa doanh nghiệp và quy trình xử lý dữ liệu khép kín để đảm bảo thông tin khách hàng của bạn luôn an toàn tuyệt đối."
    },
    {
      q: "Tôi có thể tự thiết lập kịch bản chăm sóc khách hàng không?",
      a: "Chắc chắn. Hệ thống tích hợp bộ công cụ thiết lập kịch bản thông minh, giúp bạn dễ dàng tạo các luồng tin nhắn tự động từ chào mừng, tư vấn đến nhắc lịch tour."
    },
    {
      q: "Phần mềm có dễ sử dụng cho người không rành công nghệ không?",
      a: "Rất dễ. Giao diện được thiết kế tối ưu cho người dùng Việt. Ngoài ra, MKT Software có đội ngũ hỗ trợ 1:1 giúp bạn cài đặt và sử dụng thành thạo chỉ sau 30 phút."
    },
    {
      q: "Chính sách hỗ trợ kỹ thuật như thế nào?",
      a: "Chúng tôi hỗ trợ 24/7 qua Hotline, Zalo và Teamview. Mọi vấn đề kỹ thuật của bạn sẽ được đội ngũ chuyên gia của chúng tôi xử lý ngay lập tức."
    }
  ];

  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Câu hỏi thường gặp</h2>
          <p className="text-xl text-text-muted">Giải đáp những thắc mắc phổ biến nhất của khách hàng về MKT Zalo.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={false}
              className={`border-2 rounded-[2rem] overflow-hidden transition-all duration-300 ${openIndex === i ? 'border-primary shadow-xl shadow-primary/5' : 'border-outline/20'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
              >
                <span className={`text-xl font-bold transition-colors ${openIndex === i ? 'text-primary' : 'text-text-main group-hover:text-primary'}`}>
                  {faq.q}
                </span>
                <div className={`p-2 rounded-full transition-all duration-300 ${openIndex === i ? 'bg-primary text-white rotate-180' : 'bg-primary/5 text-primary'}`}>
                  <ChevronDown size={20} />
                </div>
              </button>
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-8 text-lg text-text-muted leading-relaxed border-t border-outline/10 pt-4">
                  {faq.a}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadForm = () => {
  const { openModal } = React.useContext(ModalContext);
  return (
    <section className="section-padding bg-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-black/5">
          <div className="lg:w-1/2 p-12 md:p-20 bg-primary text-white flex flex-col justify-center space-y-10">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Sẵn sàng bùng nổ doanh số?</h2>
            <p className="text-xl text-white/80 leading-relaxed">Nhận bản dùng thử miễn phí 7 ngày và tư vấn chiến lược Zalo Marketing từ chuyên gia hàng đầu của chúng tôi.</p>
            <div className="space-y-6 pt-6">
              <div className="flex items-center gap-5">
                <div className="p-4 bg-white/10 rounded-2xl">
                  <Phone size={24} />
                </div>
                <span className="text-xl font-bold">Hotline: 0816.094.613</span>
              </div>
              <div className="flex items-center gap-5">
                <div className="p-4 bg-white/10 rounded-2xl">
                  <Mail size={24} />
                </div>
                <span className="text-xl font-bold">contact@mktsoftware.vn</span>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 p-12 md:p-20">
            <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); openModal(); }}>
              <div className="space-y-2">
                <label className="text-sm font-black text-text-muted uppercase tracking-widest pl-1">Họ và tên</label>
                <input 
                  type="text" 
                  placeholder="Nguyễn Văn A" 
                  className="w-full px-8 py-5 rounded-2xl border-2 border-outline/30 focus:border-primary focus:ring-0 transition-all text-lg"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-text-muted uppercase tracking-widest pl-1">Số điện thoại Zalo</label>
                <input 
                  type="tel" 
                  placeholder="090 123 4567" 
                  className="w-full px-8 py-5 rounded-2xl border-2 border-outline/30 focus:border-primary focus:ring-0 transition-all text-lg"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-text-muted uppercase tracking-widest pl-1">Quy mô doanh nghiệp</label>
                <div className="relative">
                  <select className="w-full px-8 py-5 rounded-2xl border-2 border-outline/30 focus:border-primary focus:ring-0 transition-all text-lg appearance-none bg-white">
                    <option>Cá nhân / Đại lý nhỏ</option>
                    <option>Công ty lữ hành tầm trung</option>
                    <option>Tập đoàn lớn</option>
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                </div>
              </div>
              <button type="submit" className="w-full py-6 bg-secondary text-white rounded-2xl font-black text-xl shadow-2xl shadow-secondary/30 hover:bg-secondary-dark hover:-translate-y-1 transition-all active:scale-[0.98]">
                Gửi yêu cầu tư vấn
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 border-t border-outline/20 bg-white">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
      <div className="space-y-4 text-center md:text-left">
        <div className="font-display text-2xl font-black text-primary tracking-tight">
          MKT Software
        </div>
        <p className="text-text-muted font-medium max-w-sm">
          © 2024 MKT Software. Bảo lưu mọi quyền. Tự động hóa cao cấp cho ngành du lịch.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-10">
        {[
          { n: 'Chính sách bảo mật', h: '#' },
          { n: 'Điều khoản dịch vụ', h: '#' },
          { n: 'Tài liệu API', h: '#' },
          { n: 'Hỗ trợ kỹ thuật', h: '#' }
        ].map((link, i) => (
          <a key={i} href={link.h} className="text-text-muted font-bold hover:text-primary transition-colors hover:underline underline-offset-8 decoration-2">
            {link.n}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

const ModalContext = React.createContext<{ openModal: () => void }>({ openModal: () => {} });

const ContactModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-4xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[500px]"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 bg-white/10 hover:bg-black/5 rounded-full transition-colors md:text-text-main"
        >
          <Zap className="rotate-45" size={24} />
        </button>

        {/* Left Section - Dark Blue */}
        <div className="md:w-5/12 bg-[#020617] p-8 md:p-12 text-white flex flex-col justify-between">
          <div className="space-y-10">
            <h2 className="text-4xl font-black italic tracking-tighter uppercase">Đừng bỏ lỡ!</h2>
            
            <div className="space-y-6">
              {[
                { t: "Hỗ trợ 24/7, hướng dẫn TẬN TÌNH đến khi bạn thành thạo sử dụng công cụ" },
                { t: "Huấn luyện tư duy chiến lược với đội ngũ chuyên gia >10 năm kinh nghiệm" },
                { t: "Bảo trì và cập nhật phần mềm trọn đời miễn phí" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold">
                    <Check size={14} />
                  </div>
                  <p className="text-sm font-medium leading-relaxed opacity-90">{item.t}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 space-y-6">
            <div className="bg-primary/20 border border-primary/30 py-3 px-6 rounded-full inline-block text-sm font-bold tracking-tight">
              +600.000 Khách hàng đã phục vụ
            </div>
            <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest opacity-40">
              <span>Agency</span>
              <span>ACAC Academy</span>
              <span>Asana</span>
            </div>
          </div>
        </div>

        {/* Right Section - White */}
        <div className="md:w-7/12 p-8 md:p-12 bg-white flex flex-col justify-center items-center text-center space-y-8">
          <div className="space-y-2">
            <p className="text-secondary font-black uppercase tracking-[0.2em] text-xs">Hỗ trợ & tư vấn nhanh chóng</p>
            <h3 className="text-4xl font-black text-[#020617] tracking-tight">LIÊN HỆ NGAY</h3>
          </div>

          <div className="w-full space-y-4 max-w-sm">
            <a 
              href="https://t.me/quangthangmarketing" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-6 p-4 rounded-3xl bg-[#2481cc] hover:bg-[#1d6ba8] transition-all group shadow-xl shadow-[#2481cc]/20"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-white">
                <Globe size={28} />
              </div>
              <div className="text-left text-white">
                <p className="text-xs font-bold uppercase opacity-70">Hỗ trợ Telegram</p>
                <p className="text-xl font-bold">@quangthangmarketing</p>
              </div>
            </a>

            <a 
              href="https://zalo.me/0816094613" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-6 p-4 rounded-3xl bg-[#0068ff] hover:bg-[#0052cc] transition-all group shadow-xl shadow-[#0068ff]/20"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-white">
                <MessageSquare size={28} />
              </div>
              <div className="text-left text-white">
                <p className="text-xs font-bold uppercase opacity-70">Hỗ trợ Zalo</p>
                <p className="text-xl font-bold">0816.094.613</p>
              </div>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const openModal = () => setIsModalOpen(true);

  return (
    <ModalContext.Provider value={{ openModal }}>
      <div className="min-h-screen">
        <Nav />
        <Hero />
        <Challenges />
        <Solutions />
        <Process />
        <Features />
        <Pricing />
        <FAQ />
        <LeadForm />
        <Footer />
        <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </ModalContext.Provider>
  );
}
