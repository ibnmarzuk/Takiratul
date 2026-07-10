import { Instagram, Send, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-academy-emerald-dark border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-academy-gold font-serif font-bold text-sm tracking-tighter">
                Tadhkiratu Al Ākhirah<br />Academy
              </span>
            </div>
            <p className="text-academy-ivory/50 text-sm leading-relaxed">
              Strengthening Muslims' relationship with Allah through authentic Islamic education rooted in the Qur'an and Sunnah.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/p/DaC76UBCAh7/?igsh=MTZpZGJoZ3Q1Z2d1ZQ==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-academy-ivory hover:bg-academy-gold hover:text-academy-emerald-dark transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/09134520324" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-academy-ivory hover:bg-[#25D366] hover:text-white transition-all">
                <MessageCircle size={20} />
              </a>
              <a href="https://www.tiktok.com/@tadhkiratu.alakhirah/photo/7655358766526860562?_r=1&u_code=f3l2bh20fe3f63&preview_pb=0&sharer_language=en&_d=f1a4adcg2jjd09&share_item_id=7655358766526860562&source=h5_m&timestamp=1782469533&user_id=7646402311157875733&sec_user_id=MS4wLjABAAAAzlctD-T-VmjHvqXL70uJkBb3r1ZnAaGOEUCZYD3w_QbIPwDgLf263rL814Kh3E3J&aweme_type=150&pic_cnt=2&social_share_type=14&utm_source=whatsapp&utm_campaign=client_share&utm_medium=android&share_iid=7654861063833487112&share_link_id=ddacd3b2-afab-4f04-8164-a283693bdab8&share_app_id=1233&ugbiz_name=UNKNOWN&ug_btm=b2878&sp_root_share_link_id=ddacd3b2-afab-4f04-8164-a283693bdab8&link_reflow_popup_iteration_sharer=%7B%22click_empty_to_play%22%3A1%2C%22dynamic_cover%22%3A1%2C%22follow_to_play_duration%22%3A-1.0%2C%22profile_clickable%22%3A1%7D&panel_source_v2=share_head_panel&share_enter_from=guide_personal_videos_share_panel&item_author_type=1&enable_checksum=1&sp_level=1&sp_root_u=f3l2bh20fe3f63&sp_root_d=f1a4adcg2jjd09" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-academy-ivory hover:bg-black hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.43V9.25a8.27 8.27 0 0 0 5.73 2.28V8.08a4.8 4.8 0 0 1-1-.08z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Courses', 'Admission', 'Community'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-academy-ivory/50 hover:text-academy-gold transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-academy-ivory/50">
                <Send size={16} className="text-academy-gold" />
                tadhkiratualkhirahacademy@gmail.com
              </li>
              <li className="flex items-center gap-3 text-sm text-academy-ivory/50">
                <MessageCircle size={16} className="text-academy-gold" />
                09134520324
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-academy-ivory/50 text-sm mb-4">Subscribe for reminders and academy updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-academy-gold/50 w-full"
              />
              <button className="bg-academy-gold text-academy-emerald-dark p-2 rounded-lg hover:bg-academy-ivory transition-all">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-academy-ivory/30">
          <p>© {currentYear} Tadhkiratu Al Ākhirah Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-academy-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-academy-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
