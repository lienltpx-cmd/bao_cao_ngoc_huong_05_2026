import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Download,
  FileText,
  MousePointer2,
  Search,
  ShieldAlert,
  Target,
  TrendingDown,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { cn } from './lib/utils';

type Metric = {
  label: string;
  current: string;
  previous: string;
  change: string;
  tone: 'up' | 'down' | 'neutral' | 'danger';
  note: string;
};

type TableRow = Record<string, string>;

const reportMeta = {
  title: 'Báo cáo SEO tháng 5/2026',
  website: 'ngochuong.net',
  client: 'Thẩm Mỹ Viện Ngọc Hường',
  period: '01/05/2026 - 31/05/2026',
  exportedAt: '03/06/2026',
  source: 'Google Search Console • Google Analytics 4 • Keyword Ranking',
};

const metrics: Metric[] = [
  { label: 'Clicks GSC', current: '5.205', previous: '5.957', change: '-12,6%', tone: 'down', note: 'Organic clicks giảm theo GSC' },
  { label: 'Impressions GSC', current: '219.984', previous: '270.693', change: '-18,7%', tone: 'down', note: 'Google giảm cơ hội hiển thị' },
  { label: 'CTR trung bình', current: '2,37%', previous: '2,20%', change: '+0,17%', tone: 'up', note: 'Click chất lượng hơn dù volume giảm' },
  { label: 'Average Position', current: '7,0', previous: '5,3', change: 'Tụt 1,7 bậc', tone: 'danger', note: 'Rủi ro ranking toàn site' },
  { label: 'Keyword Top 10', current: '23', previous: '21', change: '+2', tone: 'up', note: 'Vùng Top 10 mở rộng nhẹ' },
  { label: 'Keyword Top 20', current: '42', previous: '33', change: '+9', tone: 'up', note: 'Có thêm keyword gần trang 1' },
  { label: 'Sessions GA4', current: '7.386', previous: '6.900', change: '+7%', tone: 'up', note: 'GA4 tăng trái chiều với GSC' },
  { label: 'Key Events GA4', current: '70', previous: '11', change: '+536,36%', tone: 'up', note: 'Cần kiểm tra thống nhất tracking' },
];

const seoOverview: TableRow[] = [
  { 'Chỉ số': 'Clicks (GSC)', 'Tháng 5/2026': '5.205', 'Tháng 4/2026': '5.957', 'Đánh giá': '▼ -12,6%' },
  { 'Chỉ số': 'Impressions (GSC)', 'Tháng 5/2026': '219.984', 'Tháng 4/2026': '270.693', 'Đánh giá': '▼ -18,7%' },
  { 'Chỉ số': 'CTR trung bình', 'Tháng 5/2026': '2,37%', 'Tháng 4/2026': '2,20%', 'Đánh giá': '▲ +0,17%' },
  { 'Chỉ số': 'Average Position', 'Tháng 5/2026': '7,0', 'Tháng 4/2026': '5,3', 'Đánh giá': '▼ Tụt 1,7 bậc' },
  { 'Chỉ số': 'Keyword Top 3', 'Tháng 5/2026': '3', 'Tháng 4/2026': '6', 'Đánh giá': '▼ Giảm' },
  { 'Chỉ số': 'Keyword Top 10', 'Tháng 5/2026': '23', 'Tháng 4/2026': '21', 'Đánh giá': '▲ +2' },
  { 'Chỉ số': 'Keyword Top 20', 'Tháng 5/2026': '42', 'Tháng 4/2026': '33', 'Đánh giá': '▲ +9' },
  { 'Chỉ số': 'Sessions GA4', 'Tháng 5/2026': '7.386', 'Tháng 4/2026': '6.900', 'Đánh giá': '▲ +7%' },
  { 'Chỉ số': 'Key Events (GA4)', 'Tháng 5/2026': '70', 'Tháng 4/2026': '11', 'Đánh giá': '▲ 536.36%' },
];

const topPages: TableRow[] = [
  { URL: '/y-nghia-not-ruoi-o-vanh-tai-phai-phu-nu.html', 'Click T5': '458', 'Click T4': '517', 'CTR T5': '4,05%', 'Position T5': '6,0' },
  { URL: '/not-ruoi-o-moi-duoi-ben-phai-phu-nu.html', 'Click T5': '400', 'Click T4': '445', 'CTR T5': '2,52%', 'Position T5': '6,8' },
  { URL: '/not-ruoi-o-vanh-tai-trai-phu-nu-tot-hay-xau.html', 'Click T5': '349', 'Click T4': '377', 'CTR T5': '4,91%', 'Position T5': '6,0' },
  { URL: '/long-may-co-soi-bac.html', 'Click T5': '347', 'Click T4': '315', 'CTR T5': '6,04%', 'Position T5': '6,1' },
  { URL: '/tuong-phu-nu-ham-muon-cao-gioi-chuyen-ay.html', 'Click T5': '160', 'Click T4': '105', 'CTR T5': '5,38%', 'Position T5': '6,2' },
  { URL: '/not-ruoi-duoi-mat-trai-phu-nu-tot-hay-xau.html', 'Click T5': '133', 'Click T4': '76', 'CTR T5': '1,50%', 'Position T5': '7,3' },
];

const ctrPages: TableRow[] = [
  { Trang: 'Homepage (www.ngochuong.net)', Impressions: '7.895', Clicks: '29', CTR: '0,37% 🔴', Pos: '3,7' },
  { Trang: '/not-ruoi-duoi-mat-trai... (dưới mắt)', Impressions: '8.877', Clicks: '133', CTR: '1,50%', Pos: '7,3' },
  { Trang: '/not-ruoi-o-long-may-trai-phu-nu...', Impressions: '6.741', Clicks: '129', CTR: '1,91%', Pos: '6,6' },
  { Trang: '/not-ruoi-o-moi-duoi-ben-phai...', Impressions: '15.851', Clicks: '400', CTR: '2,52%', Pos: '6,8' },
];

const keywordSummary: TableRow[] = [
  { Nhóm: 'Tổng từ khóa theo dõi', 'Số lượng': '299' },
  { Nhóm: 'Tăng hạng', 'Số lượng': '22 từ khóa' },
  { Nhóm: 'Giảm hạng', 'Số lượng': '34 từ khóa' },
  { Nhóm: 'Top 5', 'Số lượng': '9 từ khóa' },
  { Nhóm: 'Top 10', 'Số lượng': '23 từ khóa' },
  { Nhóm: 'Top 20', 'Số lượng': '42 từ khóa' },
];

const opportunities: TableRow[] = [
  { 'Ưu tiên': '1', 'Cơ hội': 'Tối ưu CTR Homepage', 'Bằng chứng': '7.895 impressions, CTR 0,37%, pos 3,7', 'Hành động đề xuất': 'Viết lại title/meta description homepage. So sánh với đối thủ Top 3. Thêm từ khóa thương hiệu + dịch vụ chính.', Mức: 'Cao' },
  { 'Ưu tiên': '2', 'Cơ hội': "Khôi phục 'bảng giá phun môi'", 'Bằng chứng': 'Tụt từ pos 11 xuống 61 trong 1 tháng', 'Hành động đề xuất': 'Cập nhật giá mới nhất, thêm schema pricing, tăng internal link.', Mức: 'Cao' },
  { 'Ưu tiên': '3', 'Cơ hội': "Đẩy 'phun môi collagen giá bao nhiêu' vào Top 10", 'Bằng chứng': 'Pos 11, keyword dịch vụ rõ intent', 'Hành động đề xuất': 'Thêm internal link, FAQ schema, cập nhật giá và dịch vụ mới nhất.', Mức: 'Cao' },
  { 'Ưu tiên': '4', 'Cơ hội': "Tối ưu trang 'nốt ruồi dưới nọng cằm'", 'Bằng chứng': '5.950 impressions, clicks giảm 386 xuống 263', 'Hành động đề xuất': 'Cải thiện nội dung, heading, semantic và internal link.', Mức: 'Trung bình' },
  { 'Ưu tiên': '5', 'Cơ hội': 'Internal link từ blog sang dịch vụ', 'Bằng chứng': 'Traffic blog tốt nhưng trang dịch vụ không hưởng lợi', 'Hành động đề xuất': 'Thêm CTA mềm và link dịch vụ trong các bài blog traffic cao.', Mức: 'Trung bình' },
];

const risks: TableRow[] = [
  { 'Mức độ': 'Cao', 'Rủi ro': 'Nhóm từ khóa giá dịch vụ tụt hạng mạnh', 'Bằng chứng': "'Bảng giá phun môi' 11→61, 'Phun môi bao nhiêu tiền' 13→46", 'Hành động xử lý': 'Kiểm tra nội dung, đối thủ, cập nhật bảng giá và thêm internal link.', 'Trạng thái': 'Khẩn' },
  { 'Mức độ': 'Cao', 'Rủi ro': 'Average position tụt toàn site 1,7 bậc', 'Bằng chứng': 'Từ 5,3 xuống 7,0. Desktop từ 8,73 lên 11,80', 'Hành động xử lý': 'Rà soát trang tụt nhiều nhất, kiểm tra đối thủ tăng ranking.', 'Trạng thái': 'Theo dõi' },
  { 'Mức độ': 'Trung bình', 'Rủi ro': 'Key events biến động bất thường', 'Bằng chứng': 'Báo cáo ghi nhận biến động mạnh giữa T4 và T5', 'Hành động xử lý': 'Kiểm tra GA4 event tracking và Google Tag Manager.', 'Trạng thái': 'Kiểm tra' },
  { 'Mức độ': 'Trung bình', 'Rủi ro': 'Impressions giảm -18,7%', 'Bằng chứng': '270.693 xuống 219.984', 'Hành động xử lý': 'Theo dõi daily data GSC trong T6, kiểm tra algorithm/penalty nếu tiếp tục giảm.', 'Trạng thái': 'Theo dõi' },
  { 'Mức độ': 'Trung bình', 'Rủi ro': 'Ảnh hưởng Google May 2026 Core Update', 'Bằng chứng': 'Rollout 21/05–02/06 trùng giai đoạn ranking biến động cuối tháng', 'Hành động xử lý': 'Tách daily GSC trước/sau 21/05, ưu tiên audit nội dung dịch vụ/giá bị tụt.', 'Trạng thái': 'Theo dõi' },
  { 'Mức độ': 'Thấp', 'Rủi ro': 'Blog tăng traffic nhưng trang dịch vụ không hưởng lợi', 'Bằng chứng': 'Top 10 trang về clicks đều là blog', 'Hành động xử lý': 'Tăng internal link và CTA sang trang dịch vụ.', 'Trạng thái': 'Dài hạn' },
];

const actionPlan: TableRow[] = [
  { 'Ưu tiên': 'Cao', 'Hạng mục': 'Khôi phục từ khóa giá tụt hạng', 'Việc cần làm': 'Cập nhật bảng giá phun môi, phun mày; so sánh đối thủ; thêm schema pricing; tăng internal link', 'Lý do': "'Bảng giá phun môi' tụt 50 bậc", 'Kết quả kỳ vọng': 'Quay lại Top 20 trong T6, Top 10 trong T7' },
  { 'Ưu tiên': 'Cao', 'Hạng mục': 'Tối ưu CTR Homepage', 'Việc cần làm': 'Viết lại title/meta description homepage; so sánh snippet với đối thủ; thêm từ khóa thương hiệu + dịch vụ nổi bật', 'Lý do': 'Homepage pos 3,7 nhưng CTR 0,37%', 'Kết quả kỳ vọng': 'CTR tăng lên 2-3%, thêm 100+ clicks/tháng' },
  { 'Ưu tiên': 'Cao', 'Hạng mục': 'Kiểm tra GA4 event tracking', 'Việc cần làm': 'Rà soát event configuration trong GA4 và Google Tag Manager', 'Lý do': 'Key events biến động bất thường, dữ liệu conversion proxy chưa chắc', 'Kết quả kỳ vọng': 'Có dữ liệu conversion proxy chính xác' },
  { 'Ưu tiên': 'Cao', 'Hạng mục': "Đẩy 'phun môi collagen' vào Top 10", 'Việc cần làm': 'Internal link từ bài blog liên quan, bổ sung FAQ schema, cập nhật nội dung trang giá', 'Lý do': 'Pos 11, intent dịch vụ rõ', 'Kết quả kỳ vọng': 'Vào Top 10, thêm click từ keyword dịch vụ' },
  { 'Ưu tiên': 'T.Bình', 'Hạng mục': 'Phân tích ảnh hưởng core update', 'Việc cần làm': 'Tách dữ liệu GSC theo 3 giai đoạn: 01–20/05, 21–31/05, 03–15/06; lọc page/query tụt mạnh sau 21/05.', 'Lý do': 'May 2026 Core Update rollout 21/05–02/06, có thể ảnh hưởng ranking cuối tháng.', 'Kết quả kỳ vọng': 'Xác định nhóm URL/query bị update ảnh hưởng để ưu tiên audit nội dung.' },
  { 'Ưu tiên': 'T.Bình', 'Hạng mục': 'Update content trang nốt ruồi nọng cằm', 'Việc cần làm': 'Bổ sung heading, mở rộng semantic content, tối ưu on-page', 'Lý do': 'Mất 123 clicks do pos tụt 5,15 lên 8,20', 'Kết quả kỳ vọng': 'Phục hồi vị trí và clicks trong T7' },
  { 'Ưu tiên': 'T.Bình', 'Hạng mục': 'Internal link blog → dịch vụ', 'Việc cần làm': 'Thêm CTA và link dịch vụ vào 5 bài blog traffic cao nhất', 'Lý do': 'Traffic blog nhiều nhưng trang dịch vụ không hưởng lợi', 'Kết quả kỳ vọng': 'Tăng traffic trang dịch vụ 10-20% trong 2 tháng' },
  { 'Ưu tiên': 'T.Bình', 'Hạng mục': "Tối ưu trang 'phun mí vi chạm'", 'Việc cần làm': 'Cập nhật kỹ thuật, so sánh, hình ảnh thực tế, kiểm tra đối thủ', 'Lý do': 'Tụt từ 27 xuống 52', 'Kết quả kỳ vọng': 'Quay lại Top 30, tiến tới Top 20 trong T7' },
  { 'Ưu tiên': 'Thấp', 'Hạng mục': 'Theo dõi xu hướng impressions', 'Việc cần làm': 'Kiểm tra daily data GSC trong T6', 'Lý do': 'Impressions giảm -18,7% trong T5', 'Kết quả kỳ vọng': 'Phát hiện sớm vấn đề algorithm/penalty' },
];

function App() {
  const [isCopied, setIsCopied] = useState(false);
  const [agencyLogoUrl] = useState('https://vinalink.com/uploaded/logo/logo.png');

  const generateStaticHTML = async () => {
    const reportContent = document.getElementById('report-container');
    if (!reportContent) return '';

    const clone = reportContent.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.no-print').forEach((el) => el.remove());

    let styles = '';
    
    // Copy existing style tags
    document.querySelectorAll('style').forEach((styleNode) => {
      styles += `${styleNode.outerHTML}\n`;
    });

    // Fetch and inline all external stylesheets
    const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
    for (const link of links) {
      const href = link.getAttribute('href');
      if (href) {
        try {
          const response = await fetch(href);
          const cssText = await response.text();
          styles += `<style>${cssText}</style>\n`;
        } catch (err) {
          console.warn('Failed to fetch stylesheet:', href, err);
          styles += `${link.outerHTML}\n`;
        }
      }
    }

    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${reportMeta.title} - ${reportMeta.website}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  ${styles}
  <style>body{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style>
</head>
<body class="bg-slate-50 text-slate-900 font-sans antialiased">
  ${clone.outerHTML}
</body>
</html>`;
  };

  const handleDownloadHTML = async () => {
    const htmlContent = await generateStaticHTML();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bao-cao-seo-ngochuong-thang-05-2026.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyHTML = async () => {
    const htmlContent = await generateStaticHTML();
    await navigator.clipboard.writeText(htmlContent);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handlePrint = async () => {
    const reportContent = document.getElementById('report-container');
    if (!reportContent) return;

    try {
      const html2pdf = (await import('html2pdf.js')).default;
      reportContent.querySelectorAll('.no-print').forEach((el: any) => (el.style.display = 'none'));
      await html2pdf()
        .set({
          margin: 8,
          filename: 'bao-cao-seo-ngochuong-thang-05-2026.pdf',
          image: { type: 'jpeg' as const, quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'mm' as const, format: 'a4', orientation: 'landscape' as const },
          pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        })
        .from(reportContent)
        .save();
      reportContent.querySelectorAll('.no-print').forEach((el: any) => (el.style.display = ''));
    } catch (err) {
      console.error('Failed to generate PDF', err);
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" id="report-container">
      <header className="sticky top-0 z-50 bg-white/95 border-b border-slate-200 px-6 h-16 flex items-center justify-between shadow-sm backdrop-blur-sm no-print">
        <div className="flex items-center gap-4">
          <img src={agencyLogoUrl} alt="Agency Logo" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
          <div>
            <h1 className="text-lg font-black tracking-tight text-brand-navy leading-none uppercase">SEO Growth Report System</h1>
            <p className="text-[10px] text-brand-red font-black uppercase tracking-wider mt-1">Phân tích tăng trưởng • Cảnh báo rủi ro • Kế hoạch hành động</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleDownloadHTML} className="btn-secondary"><Download size={14} /> Xuất HTML</button>
          <button onClick={handlePrint} className="btn-primary"><FileText size={14} /> Xuất PDF</button>
          <button onClick={handleCopyHTML} className="btn-danger">{isCopied ? <Check size={14} /> : <Copy size={14} />} {isCopied ? 'Đã sao chép' : 'Sao chép HTML'}</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-10">
        <Hero />
        <ExecutiveSummary />
        <Section title="2. Tổng Quan Hiệu Quả SEO" icon={<BarChart3 size={18} />}>
          <MetricGrid />
          <DataTable rows={seoOverview} />
          <Insight tone="warning">Tháng 5 chứng kiến sự phân hóa rõ rệt: GA4 sessions tăng nhẹ nhưng GSC clicks giảm. Average position tụt gần 2 bậc là tín hiệu cần ưu tiên điều tra trong tháng 6.</Insight>
        </Section>
        <VisibilitySection />
        <CoreUpdateSection />
        <TrafficSection />
        <ValueSection />
        <KeywordSection />
        <LandingPageSection />
        <Section title="8. Cơ Hội SEO Tháng 6/2026" icon={<Target size={18} />}>
          <DataTable rows={opportunities} />
        </Section>
        <Section title="9. Rủi Ro Cần Xử Lý" icon={<ShieldAlert size={18} />}>
          <DataTable rows={risks} />
        </Section>
        <Section title="10. Kế Hoạch Hành Động Tháng 6/2026" icon={<Zap size={18} />}>
          <DataTable rows={actionPlan} />
        </Section>
        <Conclusion />
        <Appendix />
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-slate-950 text-white p-8 md:p-10 shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(227,6,19,0.24),transparent_34%),radial-gradient(circle_at_85%_5%,rgba(31,61,122,0.48),transparent_32%)]" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 items-end">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-red-300 mb-4">{reportMeta.source}</p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.95]">{reportMeta.title}</h1>
          <p className="mt-5 text-lg text-slate-300 max-w-3xl">Website: <strong className="text-white">{reportMeta.website}</strong> - {reportMeta.client}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <MetaBox label="Kỳ báo cáo" value={reportMeta.period} />
          <MetaBox label="Ngày xuất" value={reportMeta.exportedAt} />
          <MetaBox label="Trạng thái" value="Suy giảm nhẹ về lượng" />
          <MetaBox label="Ưu tiên T6" value="Khôi phục keyword giá" />
        </div>
      </div>
    </section>
  );
}

function MetaBox({ label, value }: { label: string; value: string }) {
  return <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-[9px] font-black uppercase tracking-widest text-slate-400">{label}</p><p className="mt-1 font-black text-white leading-tight">{value}</p></div>;
}

function ExecutiveSummary() {
  return (
    <Section title="1. Tóm Tắt Điều Hành" icon={<FileText size={18} />}>
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <div className="glass-card p-7 space-y-4 leading-relaxed text-slate-700">
          <p>Trong tháng 5/2026, SEO của ngochuong.net đang ở trạng thái suy giảm nhẹ về lượng nhưng cải thiện về chất lượng click. Website ghi nhận <strong>5.205 clicks</strong> và <strong>219.984 impressions</strong> từ Google Search Console, giảm lần lượt <strong>-12,6%</strong> và <strong>-18,7%</strong> so với tháng 4.</p>
          <p>Average position tụt từ <strong>5,3</strong> xuống <strong>7,0</strong>, cho thấy áp lực cạnh tranh tăng rõ rệt. Tuy nhiên, CTR trung bình tăng từ <strong>2,20%</strong> lên <strong>2,37%</strong>, tức các lượt hiển thị còn lại đang tạo click tốt hơn.</p>
          <p>GA4 ghi nhận <strong>7.386 sessions</strong>, tăng <strong>+7%</strong> so với tháng 4. Key events tăng từ <strong>11</strong> lên <strong>70</strong>, nhưng cần kiểm tra tracking vì trong phần rủi ro dữ liệu có dấu hiệu mô tả chưa thống nhất.</p>
        </div>
        <div className="space-y-4">
          <SignalCard tone="success" title="Tín hiệu tích cực" items={["'Phun mí mở tròng có già không' tăng từ vị trí 20 lên 8", "'Phun môi màu cam đất' tăng từ 24 lên 5", "Trang nốt ruồi dưới mắt trái tăng CTR từ 0,86% lên 1,50%"]} />
          <SignalCard tone="danger" title="Rủi ro lớn nhất" items={["Average position tụt 1,7 bậc toàn site", "'Bảng giá phun môi' tụt 11 xuống 61", "'Phun môi bao nhiêu tiền' tụt 13 xuống 46"]} />
          <SignalCard tone="focus" title="Ưu tiên tháng 6" items={["Khôi phục nhóm từ khóa giá/dịch vụ có intent chuyển đổi cao", "Tối ưu CTR Homepage", "Kiểm tra GA4/GTM event tracking"]} />
        </div>
      </div>
    </Section>
  );
}

function VisibilitySection() {
  return (
    <Section title="3. Phân Tích Visibility" icon={<Search size={18} />} subtitle="Website có đang được Google cho thêm cơ hội xuất hiện không?">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SignalCard tone="success" title="Điểm tích cực" items={["Top 20 tăng từ 33 lên 42 từ khóa", "Top 10 tăng từ 21 lên 23", "Một số từ khóa dịch vụ phục hồi mạnh: cam đất sau bong, phun mí mắt dưới, cấy collagen tươi"]} />
        <SignalCard tone="danger" title="Điểm cần chú ý" items={["Impressions toàn site giảm -18,7%", "Average position tụt từ 5,3 xuống 7,0", "Desktop tụt từ 8,73 lên 11,80, gần mất trang 1"]} />
        <SignalCard tone="focus" title="Cơ hội visibility" items={["19 từ khóa ở vị trí 11-20", "'Phun môi collagen giá bao nhiêu' ở vị trí 11", "Nhóm cấy collagen và phun môi giá có intent dịch vụ rõ"]} />
      </div>
    </Section>
  );
}

function CoreUpdateSection() {
  return (
    <Section title="3A. Tác Động Google May 2026 Core Update" icon={<ShieldAlert size={18} />} subtitle="Ảnh hưởng từ thuật toán cốt lõi của Google">
      <div className="glass-card p-5 bg-rose-50/20 border-l-4 border-l-brand-red">
        <h3 className="text-xs font-black uppercase tracking-widest text-brand-red mb-2">Bối cảnh thuật toán</h3>
        <p className="text-sm leading-relaxed text-slate-700">
          Theo Search Engine Roundtable, Google May 2026 Broad Core Update được công bố ngày <strong>21/05/2026</strong> và hoàn tất rollout ngày <strong>02/06/2026</strong>. Bài viết ghi nhận update kéo dài khoảng 12 ngày, có biến động ranking mạnh trong các đợt cuối tháng 5 và tiếp tục tăng mạnh vào ngày 02/06, ngay trước khi Google xác nhận hoàn tất.
        </p>
        <p className="text-xs text-slate-500 font-bold mt-2">
          Nguồn tham khảo: <a href="https://www.seroundtable.com/google-may-2026-core-update-done-41435.html" target="_blank" rel="noopener noreferrer" className="text-brand-navy hover:underline">Search Engine Roundtable - Google May 2026 Core Update completed</a>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <SignalCard
          tone="danger"
          title="Tác động có khả năng liên quan"
          items={[
            "Impressions giảm -18,7% và average position tụt từ 5,3 xuống 7,0 trùng với giai đoạn Google rollout core update từ 21/05.",
            "Nhóm keyword transactional về giá dịch vụ tụt mạnh: 'Bảng giá phun môi' 11→61, 'Phun môi bao nhiêu tiền' 13→46.",
            "Desktop tụt sâu từ 8,73 lên 11,80, cho thấy SERP có thể đã được tái phân bổ sau update."
          ]}
        />
        <SignalCard
          tone="focus"
          title="Giới hạn kết luận"
          items={[
            "Không nên kết luận toàn bộ suy giảm tháng 5 do core update, vì update chỉ bắt đầu từ 21/05/2026.",
            "Cần tách daily GSC trước/sau 21/05 để xác định mức giảm xảy ra trước rollout hay sau rollout.",
            "GA4 sessions tăng +7% trong khi GSC clicks giảm, nên cần kiểm tra thêm channel grouping và tracking."
          ]}
        />
        <SignalCard
          tone="success"
          title="Hướng xử lý theo core update"
          items={[
            "Ưu tiên cải thiện nội dung hữu ích, rõ intent, có thông tin giá/dịch vụ cập nhật và bằng chứng thực tế.",
            "Không xử lý theo hướng “vá kỹ thuật” đơn thuần; core update thường đánh giá chất lượng tổng thể và độ phù hợp nội dung.",
            "Theo dõi thêm dữ liệu 03–15/06 để xem website phục hồi, đi ngang hay tiếp tục giảm sau khi rollout hoàn tất."
          ]}
        />
      </div>

      <Insight tone="warning">
        Kết luận tác động: May 2026 Core Update là yếu tố giải thích hợp lý cho biến động ranking cuối tháng 5, đặc biệt ở nhóm từ khóa dịch vụ/giá. Tuy nhiên, báo cáo cần đánh dấu đây là giả thuyết có bằng chứng thời điểm, chưa phải kết luận nhân quả nếu chưa có phân tích daily GSC theo mốc 21/05 và 02/06.
      </Insight>
    </Section>
  );
}

function TrafficSection() {
  return (
    <Section title="4. Phân Tích Traffic" icon={<MousePointer2 size={18} />} subtitle="Khả năng hiển thị có chuyển hóa thành lượt truy cập thật không?">
      <Insight tone="neutral">Tổng clicks tháng 5 đạt 5.205, giảm -12,6% so với tháng 4. CTR trung bình cải thiện nhẹ từ 2,20% lên 2,37%, nhưng Top traffic vẫn chủ yếu đến từ blog thông tin thay vì trang dịch vụ.</Insight>
      <div className="space-y-3"><h3 className="subhead">Top trang kéo traffic nhất</h3><DataTable rows={topPages} /></div>
      <SignalCard tone="danger" title="Trang mất clicks nhiều nhất" items={["/y-nghia-tung-vi-tri-cua-not-ruoi-duoi-nong-cam-phu-nu.html: giảm 123 clicks, position 5,15 lên 8,20", "/van-menh-cua-not-ruoi-canh-mui-trai-phu-nu.html: giảm 79 clicks", "/long-may-moc-o-an-duong-co-tot-khong.html: giảm 62 clicks, position 7,45 lên 12,31"]} />
    </Section>
  );
}

function ValueSection() {
  return (
    <Section title="5. Phân Tích Value" icon={<ArrowUpRight size={18} />} subtitle="Traffic organic có tạo ra tín hiệu giá trị hay chỉ tăng về số lượng?">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SignalCard tone="success" title="Engagement tốt" items={["/long-may-co-soi-bac.html: 38,3 giây", "/not-ruoi-giua-mi-mat-va-long-may.html: 38,9 giây", "/thuc-don-7-ngay-danh-cho-nguoi-xam-moi.html: 31,2 giây"]} />
        <SignalCard tone="danger" title="Cần xem lại" items={["/seo-cham-c-la-gi.html chỉ 5,7 giây với 34 sessions", "Nội dung không liên quan trực tiếp đến dịch vụ thẩm mỹ viện", "Cần kiểm tra mục đích tồn tại hoặc điều hướng lại"]} />
      </div>
      <Insight tone="warning">Tháng 5 ghi nhận 70 key events từ 7.386 sessions. Homepage đóng góp 36 key events từ 858 sessions; /tin-tuc-ngoc-huong ghi nhận 27 key events từ 2 sessions, đây là tỷ lệ bất thường cần kiểm tra cấu hình event.</Insight>
    </Section>
  );
}

function KeywordSection() {
  return (
    <Section title="6. Phân Tích Từ Khóa" icon={<TrendingUp size={18} />}>
      <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-6">
        <DataTable rows={keywordSummary} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SignalCard tone="success" title="Tăng hạng mạnh" items={["'Phun môi màu cam đất sau khi bong': 38 lên 2", "'Có nên phun mí mắt dưới không': 69 lên 13", "'Cấy collagen tươi ở đâu tốt': 47 lên 14", "'Phun môi uy tín Hà Nội': 47 lên 20"]} />
          <SignalCard tone="danger" title="Tụt hạng nghiêm trọng" items={["'Bảng giá phun môi': 11 xuống 61", "'Phun môi bao nhiêu tiền': 13 xuống 46", "'Triệt lông toàn thân giá bao nhiêu': 24 xuống 55", "'Bắn tàn nhang bao lâu thì rửa mặt được': 27 xuống 82"]} />
        </div>
      </div>
      <SignalCard tone="focus" title="Từ khóa cơ hội vị trí 11-20" items={["'Phun môi collagen giá bao nhiêu' pos 11", "'Phun môi tế bào gốc giá bao nhiêu' pos 12", "'Cấy collagen tươi review' pos 13", "'Cấy collagen tươi ở đâu tốt' pos 14", "'Có nên phun mí mắt dưới không' pos 13"]} />
    </Section>
  );
}

function LandingPageSection() {
  return (
    <Section title="7. Phân Tích Landing Page" icon={<Target size={18} />}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SignalCard tone="success" title="Trang tăng trưởng tốt" items={["/long-may-co-soi-bac.html: 347 clicks, CTR 6,04%, engagement 38,3 giây", "/not-ruoi-duoi-mat-trai-phu-nu-tot-hay-xau.html: 133 clicks, CTR 1,50%", "/tuong-phu-nu-ham-muon-cao-gioi-chuyen-ay.html: 160 clicks"]} />
        <SignalCard tone="danger" title="Trang mất hiệu quả" items={["/y-nghia-tung-vi-tri-cua-not-ruoi-duoi-nong-cam-phu-nu.html mất 123 clicks", "/van-menh-cua-not-ruoi-canh-mui-trai-phu-nu.html mất 79 clicks", "/long-may-moc-o-an-duong-co-tot-khong.html mất 62 clicks"]} />
        <SignalCard tone="focus" title="Cơ hội lớn nhất" items={["Homepage pos 3,66 nhưng CTR chỉ 0,37%", "CTR kỳ vọng với vị trí này nên cao hơn nhiều", "Cần tối ưu title/meta description và snippet ngay"]} />
      </div>
      <div className="mt-6">
        <DataTable rows={ctrPages} />
      </div>
      <Insight tone="warning">Cơ hội lớn nhất: Homepage đang ở vị trí 3,66 trung bình nhưng CTR chỉ 0,37%. Cần kiểm tra và tối ưu title/meta description ngay.</Insight>
    </Section>
  );
}

function Conclusion() {
  return (
    <Section title="11. Kết Luận Cho Client" icon={<Check size={18} />}>
      <div className="glass-card p-7 space-y-4 text-slate-700 leading-relaxed">
        <p>Trong tháng 5/2026, SEO của ngochuong.net đang ở trạng thái cần chú ý: có tín hiệu tích cực cục bộ nhưng xu hướng tổng thể đang đi xuống.</p>
        <p>Tín hiệu tích cực lớn nhất là một số từ khóa dịch vụ đang phục hồi ấn tượng: 'Phun môi màu cam đất' lên Top 5, 'Có nên phun mí mắt dưới không' tăng từ Top 70 lên Top 15, và trang nốt ruồi dưới mắt trái cải thiện CTR từ 0,86% lên 1,50%.</p>
        <p>Vấn đề cần xử lý gấp gồm: nhóm từ khóa giá dịch vụ mất vị trí nghiêm trọng, average position toàn site tụt từ 5,3 xuống 7,0, impressions giảm -18,7%, và key events có dấu hiệu tracking cần kiểm tra.</p>
        <p>Tháng 6 nên tập trung vào 3 việc: khôi phục nhóm từ khóa giá dịch vụ, tối ưu CTR Homepage, và kiểm tra/sửa GA4 event tracking. Làm được 3 việc này sẽ giúp chuyển SEO từ trạng thái có traffic thông tin sang có cơ hội tiếp cận khách hàng dịch vụ.</p>
        <p className="text-sm text-slate-500 italic">Ghi chú: Do chưa có dữ liệu CRM, báo cáo chỉ đánh giá đến mức traffic, engagement và conversion proxy. Chưa thể kết luận doanh thu thực tế hay số lead đã chốt từ SEO.</p>
      </div>
    </Section>
  );
}

function Appendix() {
  return (
    <section className="rounded-[2rem] bg-brand-navy text-white p-8 shadow-xl mb-10">
      <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-200 mb-3">Phụ lục: Tóm tắt cho quản lý</p>
      <p className="text-lg leading-relaxed">Tháng 5/2026, ngochuong.net ghi nhận 5.205 clicks và 219.984 impressions từ GSC, giảm lần lượt 12,6% và 18,7% so với tháng 4. Average position tụt từ 5,3 xuống 7,0. GA4 ghi nhận 7.386 sessions, tăng nhẹ +7%, nhưng dữ liệu key events cần kiểm tra tracking. Điểm tích cực: Top 20 tăng từ 33 lên 42 từ khóa; một số keyword dịch vụ phục hồi mạnh. Rủi ro lớn nhất: 'Bảng giá phun môi' tụt từ vị trí 11 xuống 61. Tháng 6 cần ưu tiên khôi phục từ khóa giá, tối ưu CTR Homepage và kiểm tra GA4 event tracking.</p>
      <p className="mt-6 text-[10px] font-black uppercase tracking-widest text-blue-200">Báo cáo được tạo bởi SEO Growth Report System • GSC + GA4 + Keyword Ranking • 03/06/2026</p>
    </section>
  );
}

function MetricGrid() {
  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{metrics.map((metric) => <MetricCard key={metric.label} metric={metric} />)}</div>;
}

function MetricCard({ metric }: { metric: Metric }) {
  const Icon = metric.tone === 'up' ? TrendingUp : TrendingDown;
  return (
    <div className="glass-card p-5 border-b-4 border-b-transparent hover:border-b-brand-red transition-all">
      <div className="flex items-start justify-between gap-3">
        <p className="label-caps">{metric.label}</p>
        <Icon className={cn(metric.tone === 'up' ? 'text-emerald-500' : 'text-brand-red')} size={18} />
      </div>
      <p className="mt-3 text-4xl font-black tracking-tighter text-slate-900">{metric.current}</p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className={cn('text-[11px] font-black px-2 py-1 rounded uppercase', metric.tone === 'up' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-brand-red')}>{metric.change}</span>
        <span className="text-[10px] text-slate-400 font-bold">T4: {metric.previous}</span>
      </div>
      <p className="mt-3 text-xs text-slate-500 font-semibold leading-relaxed">{metric.note}</p>
    </div>
  );
}

function Section({ title, subtitle, icon, children }: { title: string; subtitle?: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-brand-red shadow-sm">{icon}</div>
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500 font-semibold italic">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function SignalCard({ title, items, tone }: { title: string; items: string[]; tone: 'success' | 'danger' | 'focus' }) {
  const color = tone === 'success' ? 'emerald' : tone === 'danger' ? 'rose' : 'blue';
  return (
    <div className={cn('glass-card p-5 h-full', tone === 'danger' && 'bg-rose-50/50', tone === 'success' && 'bg-emerald-50/40', tone === 'focus' && 'bg-blue-50/40')}>
      <h3 className={cn('text-xs font-black uppercase tracking-widest mb-4', color === 'emerald' ? 'text-emerald-700' : color === 'rose' ? 'text-rose-700' : 'text-brand-navy')}>{title}</h3>
      <ul className="space-y-3">
        {items.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-700"><span className={cn('mt-2 h-1.5 w-1.5 rounded-full shrink-0', color === 'emerald' ? 'bg-emerald-500' : color === 'rose' ? 'bg-brand-red' : 'bg-brand-navy')} />{item}</li>)}
      </ul>
    </div>
  );
}

function Insight({ children, tone }: { children: React.ReactNode; tone: 'warning' | 'neutral' }) {
  return <div className={cn('rounded-2xl border p-5 text-sm font-semibold leading-relaxed flex gap-3', tone === 'warning' ? 'bg-amber-50 border-amber-100 text-amber-900' : 'bg-white border-slate-200 text-slate-700')}><AlertCircle size={18} className={tone === 'warning' ? 'text-amber-500 shrink-0' : 'text-brand-navy shrink-0'} />{children}</div>;
}

function DataTable({ rows, compact = false }: { rows: TableRow[]; compact?: boolean }) {
  if (!rows.length) return null;
  const headers = Object.keys(rows[0]);
  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-100 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-200">
              {headers.map((header) => <th key={header} className={cn('px-4 py-3 whitespace-nowrap', !compact && 'px-5 py-4')}>{header}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((row, index) => (
              <tr key={index} className="hover:bg-slate-50 transition-colors">
                {headers.map((header) => <td key={header} className={cn('px-4 py-3 text-xs text-slate-700 align-top', !compact && 'px-5 py-4 text-sm', header === headers[0] && 'font-black text-slate-900')}>{row[header]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
