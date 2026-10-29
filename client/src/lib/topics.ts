// Topic registry for Limboto Tower guide. Pure data only — no React imports — so the
// Cloudflare Worker can also read topic slugs. Content follows the site's "verify before
// claiming" tone: unverified prices, hours, tower access, lift operation and facilities are
// described as needing on-site or operator confirmation, never as fixed facts.
import type { Locale } from "@/lib/siteContent";

export type TopicGroup = "tentang" | "kunjungan" | "transportasi" | "kuliner" | "wisata" | "itinerary";

export const topicGroups: Record<TopicGroup, { id: { label: string; title: string }; en: { label: string; title: string } }> = {
  tentang: {
    id: { label: "Tentang Menara", title: "Tentang Menara Keagungan Limboto" },
    en: { label: "About the tower", title: "About Limboto Tower" },
  },
  kunjungan: {
    id: { label: "Panduan Kunjungan", title: "Rencanakan Kunjungan ke Menara" },
    en: { label: "Visit guide", title: "Plan a Visit to the Tower" },
  },
  transportasi: {
    id: { label: "Transportasi", title: "Transportasi ke Menara Limboto" },
    en: { label: "Transport", title: "Getting to Limboto Tower" },
  },
  kuliner: {
    id: { label: "Kuliner Sekitar", title: "Kuliner di Sekitar Limboto" },
    en: { label: "Food nearby", title: "Food Around Limboto" },
  },
  wisata: {
    id: { label: "Wisata Sekitar", title: "Wisata di Sekitar Menara" },
    en: { label: "Nearby attractions", title: "Attractions Around the Tower" },
  },
  itinerary: {
    id: { label: "Rencana Perjalanan", title: "Rencana & Rute di Limboto" },
    en: { label: "Limboto itineraries", title: "Itineraries & Routes in Limboto" },
  },
};

export interface TopicContent {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  lead: string;
  updated: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  faq: { q: string; a: string }[];
}

export interface Topic {
  slug: string;
  group: TopicGroup;
  id: TopicContent;
  en: TopicContent;
  related: string[];
}

const UPDATED_ID = "Diperbarui: 29 Oktober 2026";
const UPDATED_EN = "Updated: 29 October 2026";

export const topics: Topic[] = [
  // ───────────────────────────── A. Sejarah & inti ─────────────────────────────
  {
    slug: "sejarah-menara-keagungan-limboto",
    group: "tentang",
    related: ["arsitektur-dan-makna-menara-pakaya", "taman-menara-limboto", "status-kunjungan-menara-pakaya"],
    id: {
      metaTitle: "Sejarah Menara Keagungan Limboto: Dari Profil Daerah hingga Penataan 2026",
      metaDescription: "Catatan sejarah Menara Keagungan Limboto / Pakaya Tower di Kayubulan, Gorontalo: profil daerah, tinggi 65 m, dan penataan kawasan yang masih berjalan pada 2026.",
      kicker: "Tentang menara",
      h1: "Sejarah singkat Menara Keagungan Limboto.",
      lead: "Menara Keagungan Limboto, yang juga dikenal sebagai Pakaya Tower, adalah penanda visual di pusat pemerintahan Kabupaten Gorontalo. Catatan berikut mengumpulkan apa yang tercantum di profil daerah dan berita resmi, bukan klaim akses pengunjung.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Apa yang tertulis di profil daerah",
          body: "Portal DPMPTSP Provinsi Gorontalo mencantumkan Menara Keagungan Limboto sebagai Pakaya Tower dengan tinggi 65 meter dalam profil daerah. Keterangan ini menjelaskan identitas dan bentuk menara, bukan konfirmasi bahwa pengunjung boleh naik ke atas.",
        },
        {
          heading: "Penataan kawasan yang masih berlangsung",
          body: "Pemerintah Kabupaten Gorontalo melaporkan pada 14 Juni 2026 bahwa penataan ruang terbuka dan fasilitas pendukung di sekitar menara masih berlangsung. Berita itu tidak membuktikan seluruh pekerjaan selesai atau akses naik menara dibuka.",
        },
        {
          heading: "Memisahkan taman dari struktur menara",
          body: "Kunjungan ke taman dan area luar ruang berbeda dengan masuk ke dalam struktur menara. Status lift, tangga, lantai pandang, dan biaya masing-masing perlu ditanyakan kepada pengelola saat tiba.",
        },
      ],
      faq: [
        { q: "Kapan menara ini dibangun?", a: "Sumber terbuka yang kami temukan merujuk pada profil daerah dan berita penataan 2026, bukan dokumen tahun pendirian resmi. Kami belum menemukan tanggal pendirian yang terverifikasi, sehingga lebih baik memeriksanya melalui sumber pemerintah daerah sebelum mengutip tahun tertentu." },
        { q: "Berapa tinggi menaranya?", a: "Profil daerah DPMPTSP Provinsi Gorontalo menyebut tinggi 65 meter. Angka ini berasal dari profil tersebut dan bukan hasil ukur mandiri kami." },
        { q: "Apakah menara sudah bisa dikunjungi penuh?", a: "Berita Juni 2026 menyebutkan penataan masih berlangsung. Jangan menganggap seluruh kawasan dan akses naik menara sudah dibuka; tanyakan kondisi terkini di lokasi." },
      ],
    },
    en: {
      metaTitle: "History of Limboto Tower: Regional Profile and 2026 Redevelopment",
      metaDescription: "Notes on the history of Menara Keagungan Limboto / Pakaya Tower in Kayubulan, Gorontalo: regional profile, 65-metre height, and ongoing site works in 2026.",
      kicker: "About the tower",
      h1: "A short history of Limboto Tower.",
      lead: "Menara Keagungan Limboto, also known as Pakaya Tower, is a visual landmark at the administrative centre of Gorontalo Regency. The notes below gather what regional profiles and official news state — not claims about visitor access.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "What the regional profile says",
          body: "Gorontalo Province's DPMPTSP regional profile lists Menara Keagungan Limboto as Pakaya Tower with a height of 65 metres. This describes the tower's identity and form; it does not confirm that visitors may go up.",
        },
        {
          heading: "Ongoing site works",
          body: "A 14 June 2026 Gorontalo Regency report described ongoing works on open spaces and supporting facilities around the tower. The report does not establish that all work is finished or that tower access is open.",
        },
        {
          heading: "Separating the park from the structure",
          body: "A visit to the park and outdoor area is different from entering the tower structure. Ask the operator about the lift, stairs, observation levels and any charges when you arrive.",
        },
      ],
      faq: [
        { q: "When was the tower built?", a: "The open sources we found refer to a regional profile and 2026 redevelopment news, not an official founding-year document. We have not found a verified founding date, so check the regional government source before citing a specific year." },
        { q: "How tall is the tower?", a: "The DPMPTSP regional profile mentions 65 metres. That figure comes from that profile, not from our own measurement." },
        { q: "Is the tower fully open to visitors?", a: "The June 2026 news said works were ongoing. Do not assume the whole area and tower access are open; ask about current conditions on site." },
      ],
    },
  },
  {
    slug: "arsitektur-dan-makna-menara-pakaya",
    group: "tentang",
    related: ["sejarah-menara-keagungan-limboto", "taman-menara-limboto", "menara-limboto-malam-hari"],
    id: {
      metaTitle: "Arsitektur & Makna Menara Pakaya: Bentuk, Tinggi, dan Cerita Lokal",
      metaDescription: "Mengenal bentuk dan makna Menara Pakaya / Menara Keagungan Limboto di Limboto: struktur menara terbuka, gerbang, dan perannya sebagai penanda kota.",
      kicker: "Tentang menara",
      h1: "Bentuk dan makna Menara Pakaya.",
      lead: "Menara Pakaya bukan sekadar bangunan tinggi; ia dipahami warga sebagai penanda arah dan identitas kawasan pemerintahan Kabupaten Gorontalo. Penjelasan di bawah hanya menyusun referensi yang ada, bukan jadwal kunjungan.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Struktur yang mudah dikenali",
          body: "Menara memiliki struktur terbuka dengan gerbang di bawahnya dan taman di sekitarnya. Bentuk ini membuatnya mudah dijadikan titik orientasi saat berjalan di kawasan Kayubulan.",
        },
        {
          heading: "Nama yang berkaitan",
          body: "Di berbagai sumber dan papan informasi, tempat ini juga disebut Limboto Tower, Pakaya Tower, atau Menara Pakaya. Semua nama merujuk pada objek yang sama, sehingga penjelasan kami menyatukannya.",
        },
        {
          heading: "Peran sebagai penanda kota",
          body: "Karena posisinya di pusat administrasi, menara berfungsi sebagai rujukan arah bagi warga dan pengunjung. Hal ini membantu menyusun rute kota tanpa mengandalkan papan nama yang mungkin berubah.",
        },
      ],
      faq: [
        { q: "Mengapa menara disebut Pakaya?", a: "Nama Pakaya muncul dalam profil daerah dan papan informasi lokal sebagai varian penyebutan Menara Keagungan Limboto. Kami tidak memverifikasi asal-usul kata secara mendalam; sebutan tersebut kami tampilkan karena digunakan di sumber resmi setempat." },
        { q: "Apakah bisa masuk ke dalam menara?", a: "Belum kami verifikasi. Struktur terbuka dan taman dapat dilihat dari luar; akses bagian dalam, lift, dan lantai pandang perlu ditanyakan kepada pengelola." },
        { q: "Apakah menara diterangi pada malam hari?", a: "Pencahayaan malam hari belum kami verifikasi sebagai jadwal tetap. Lihat halaman khusus malam hari untuk catatan lebih hati-hati." },
      ],
    },
    en: {
      metaTitle: "Architecture & Meaning of Pakaya Tower: Form, Height and Local Story",
      metaDescription: "Understand the form and meaning of Pakaya Tower / Menara Keagungan Limboto in Limboto: open tower structure, gateway and its role as a civic landmark.",
      kicker: "About the tower",
      h1: "The form and meaning of Pakaya Tower.",
      lead: "Pakaya Tower is more than a tall structure; locals read it as a civic orientation point and identity marker for Gorontalo Regency's administrative area. The notes below only compile existing references, not a visit schedule.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "An easy-to-recognise structure",
          body: "The tower has an open structure with a gateway beneath it and a park around it. This form makes it a useful orientation point when walking around Kayubulan.",
        },
        {
          heading: "Related names",
          body: "In various sources and local signage the place is also called Limboto Tower, Pakaya Tower or Menara Pakaya. All names refer to the same object, so our explanations treat them together.",
        },
        {
          heading: "Role as a civic marker",
          body: "Because of its position in the administrative centre, the tower serves as a directional reference for residents and visitors, helping to build a town route without relying on signage that may change.",
        },
      ],
      faq: [
        { q: "Why is it called Pakaya?", a: "Pakaya appears in the regional profile and local signage as a variant name for Menara Keagungan Limboto. We have not deeply verified the word's origin; we show it because official local sources use it." },
        { q: "Can visitors enter the tower?", a: "Not verified. The open structure and park can be viewed from outside; interior access, lift and observation levels need to be confirmed with the operator." },
        { q: "Is the tower lit at night?", a: "Night lighting is not verified as a fixed schedule. See the dedicated night page for a more cautious note." },
      ],
    },
  },
  {
    slug: "taman-menara-limboto",
    group: "tentang",
    related: ["sejarah-menara-keagungan-limboto", "fasilitas-sekitar-menara-limboto", "waktu-terbaik-menara-limboto"],
    id: {
      metaTitle: "Taman Menara Limboto: Membedakan Taman dari Akses Naik Menara",
      metaDescription: "Taman di sekitar Menara Limboto sedang ditata pada 2026. Pelajari perbedaan antara kunjungan taman luar ruang dan akses ke dalam struktur menara.",
      kicker: "Tentang menara",
      h1: "Taman di sekitar menara.",
      lead: "Kawasan taman di sekitar Menara Keagungan Limboto dilaporkan sedang ditata pada Juni 2026. Halaman ini membantu membedakan area luar ruang yang bisa dijelajahi dari struktur menara yang aksesnya belum terverifikasi.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Ruang terbuka sebagai titik kumpul",
          body: "Taman berfungsi sebagai ruang terbuka yang membantu orientasi kota. Kondisi tapak dapat berubah selama penataan, sehingga ikuti batas akses dan arahan petugas saat berkunjung.",
        },
        {
          heading: "Bukan jaminan masuk menara",
          body: "Keberadaan taman tidak membuktikan pengunjung boleh masuk ke dalam menara atau menggunakan lift dan lantai pandang. Pisahkan rencana jalan-jalan di taman dari rencana naik menara.",
        },
        {
          heading: "Kenyamanan dasar di luar ruang",
          body: "Bawa air minum, alas kaki yang stabil, dan persiapan menghadapi hujan singkat. Fasilitas seperti toilet dan tempat duduk sebaiknya ditanyakan langsung karena kondisi operasional dapat berubah.",
        },
      ],
      faq: [
        { q: "Apakah taman buka untuk umum?", a: "Ruang terbuka di sekitar menara umumnya dapat diakses, tetapi penataan 2026 dapat mengubah batas dan jalur. Konfirmasikan kondisi hari itu sebelum berjalan jauh." },
        { q: "Apakah ada tiket masuk taman?", a: "Tarif masuk kawasan belum kami verifikasi. Tanyakan biaya di lokasi dan hindari membayar sebelum ada kejelasan." },
        { q: "Bolehkah anak bermain di taman?", a: "Area luar ruang cocok untuk jalan santai bersama anak, asalkan pengawasan dilakukan dan batas penataan dihormati." },
      ],
    },
    en: {
      metaTitle: "Menara Limboto Park: Park Visit vs Tower Access",
      metaDescription: "The park around Limboto Tower was being redesigned in 2026. Learn the difference between outdoor park visits and access to the tower structure.",
      kicker: "About the tower",
      h1: "The park around the tower.",
      lead: "The park area around Menara Keagungan Limboto was reported to be under redesign in June 2026. This page helps separate the outdoor area you can walk through from the tower structure whose access is unverified.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Open space as a meeting point",
          body: "The park acts as open space that helps with city orientation. Site conditions can change during redevelopment, so follow access boundaries and staff directions when visiting.",
        },
        {
          heading: "Not a guarantee of tower entry",
          body: "A park's existence does not prove visitors may enter the tower or use the lift and observation level. Keep a park stroll separate from any plan to go up the tower.",
        },
        {
          heading: "Basic outdoor comfort",
          body: "Carry drinking water, stable footwear and preparation for brief rain. Facilities such as toilets and seating are best confirmed directly because operating conditions can change.",
        },
      ],
      faq: [
        { q: "Is the park open to the public?", a: "The open area around the tower is generally accessible, but the 2026 redesign may change boundaries and paths. Confirm the day's conditions before walking far." },
        { q: "Is there a park entrance fee?", a: "Grounds admission has not been verified. Ask about charges on site and avoid paying before there is clarity." },
        { q: "Can children play in the park?", a: "The outdoor area suits a relaxed walk with children, provided supervision is maintained and redevelopment boundaries are respected." },
      ],
    },
  },
  {
    slug: "menara-limboto-malam-hari",
    group: "tentang",
    related: ["waktu-terbaik-menara-limboto", "makan-malam-dekat-menara-limboto", "itinerary-malam-di-limboto"],
    id: {
      metaTitle: "Menara Limboto Malam Hari: Catatan Cahaya, Keamanan, dan Pulang",
      metaDescription: "Kunjungan malam ke Menara Limboto: pencahayaan belum terverifikasi sebagai jadwal tetap,Tips keamanan, dan transportasi pulang dari Limboto.",
      kicker: "Tentang menara",
      h1: "Menara Limboto saat malam hari.",
      lead: "Banyak pengunjung penasaran melihat menara pada malam hari. Catatan berikut hati-hati: kami belum memverifikasi jadwal pencahayaan tetap, sehingga panduan fokus pada keamanan dan transportasi pulang.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Pencahayaan belum terverifikasi",
          body: "Kami tidak menemukan sumber resmi yang menetapkan jam pencahayaan menara secara tetap. Jangan menganggap menara selalu terang di malam hari; kondisi bisa berubah karena penataan kawasan.",
        },
        {
          heading: "Keamanan dan kenyamanan",
          body: "Kawasan luar ruang terasa berbeda setelah gelap. Berjalanlah di area yang terang, hindari sudut sepi, dan pastikan perangkat serta transportasi pulang sudah dipersiapkan.",
        },
        {
          heading: "Transportasi pulang",
          body: "Opsi angkutan malam hari di kota kabupaten bisa terbatas. Siapkan kendaraan pribadi, taksi, atau layanan berbasis aplikasi sebelum gelap, dan konfirmasikan perjalanan kembali dengan penyedia.",
        },
      ],
      faq: [
        { q: "Jam berapa menara diterangi?", a: "Belum kami verifikasi sebagai jadwal tetap. Sebaiknya cek langsung di lokasi atau tanyakan pengelola daripada mengandalkan jam yang tersebar di situs lain." },
        { q: "Apakah aman berkunjung malam hari?", a: "Gunakan area terang dan hindari sudut sepi. Kami tidak dapat menjamin kondisi keamanan malam hari karena bergantung pada situasi setempat." },
        { q: "Bagaimana pulang setelah malam?", a: "Siapkan opsi transportasi sebelum gelap. Angkutan malam bisa terbatas, sehingga taksi atau kendaraan pribadi lebih andal." },
      ],
    },
    en: {
      metaTitle: "Limboto Tower at Night: Lighting, Safety and Getting Back",
      metaDescription: "An evening visit to Limboto Tower: lighting is not verified as a fixed schedule. Safety notes and getting back from Limboto at night.",
      kicker: "About the tower",
      h1: "Limboto Tower after dark.",
      lead: "Many visitors are curious about the tower at night. A cautious note: we have not verified a fixed lighting schedule, so this guide focuses on safety and the trip back.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Lighting is not verified",
          body: "We found no official source setting a fixed lighting schedule for the tower. Do not assume it is always lit at night; conditions may change because of site works.",
        },
        {
          heading: "Safety and comfort",
          body: "An outdoor area feels different after dark. Walk in lit areas, avoid quiet corners, and make sure your device and way back are prepared.",
        },
        {
          heading: "Getting back",
          body: "Late-night transport in a regency town can be limited. Arrange a private vehicle, taxi or app-based ride before dark, and confirm the return with the provider.",
        },
      ],
      faq: [
        { q: "What time is the tower lit?", a: "Not verified as a fixed schedule. Check on site or ask the operator rather than relying on times shared on other websites." },
        { q: "Is it safe to visit at night?", a: "Use lit areas and avoid quiet corners. We cannot guarantee night safety because it depends on local conditions." },
        { q: "How do I get back after dark?", a: "Arrange transport before dark. Late options can be limited, so a taxi or private vehicle is more reliable." },
      ],
    },
  },
  {
    slug: "spot-foto-menara-limboto",
    group: "tentang",
    related: ["menara-limboto-malam-hari", "waktu-terbaik-menara-limboto", "itinerary-2-jam-menara-limboto"],
    id: {
      metaTitle: "Spot Foto Menara Limboto: Posisi Pengambilan Gambar yang Masuk Akal",
      metaDescription: "Saran spot foto Menara Limboto berdasarkan posisi menara di Kayubulan: dari taman, dari jalan mendekat, dan Tips menjaga privasi serta keamanan saat memotret.",
      kicker: "Tentang menara",
      h1: "Tempat memotret menara.",
      lead: "Menara yang menjulang membuat latar foto yang mudah dikenali. Spot di bawah ini disusun dari posisi menara di kawasan Kayubulan, bukan dari klaim akses khusus ke bagian atas.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Dari area taman",
          body: "Area terbuka di sekitar menara memberijarak pandang yang cukup untuk memotret seluruh struktur. Waktu paling nyaman biasanya pagi dan sore hari dengan cahaya lebih lembut.",
        },
        {
          heading: "Dari jalan mendekat",
          body: "Saat mendekati kawasan, jalan dan gerbang di sekitarnya dapat menjadi latar yang menunjukkan konteks kota. Berhentilah di tempat aman dan jangan menghalangi lalu lintas.",
        },
        {
          heading: "Etika dan keamanan memotret",
          body: "Hargai batas penataan kawasan, jangan memotret area terlarang, dan perhatikan privasi orang lain. Hindari menggunakan drone tanpa izin yang jelas.",
        },
      ],
      faq: [
        { q: "Di mana spot foto terbaik?", a: "Area taman memberi jarak pandang utuh ke menara. Kami tidak menetapkan satu titik terbaik karena kondisi tapak dapat berubah akibat penataan 2026." },
        { q: "Boleh pakai drone?", a: "Penggunaan drone butuh izin yang sah. Jangan menganggap bebas memotret dari udara di sekitar kawasan pemerintahan." },
        { q: "Kapan cahaya paling baik?", a: "Pagi dan sore hari umumnya memberi cahaya lebih lembut untuk foto luar ruang." },
      ],
    },
    en: {
      metaTitle: "Limboto Tower Photo Spots: Sensible Vantage Points",
      metaDescription: "Photo spot suggestions for Limboto Tower based on its position in Kayubulan: from the park, from the approach road, and etiquette and safety tips.",
      kicker: "About the tower",
      h1: "Where to photograph the tower.",
      lead: "The tall tower makes a recognisable backdrop. The spots below are based on the tower's position in Kayubulan, not on claims of special access to upper levels.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "From the park area",
          body: "The open space around the tower gives enough viewing distance to capture the whole structure. The most comfortable light is usually morning and late afternoon.",
        },
        {
          heading: "From the approach road",
          body: "As you approach, the roads and gateway can show the town context. Stop only where safe and do not block traffic.",
        },
        {
          heading: "Photography etiquette and safety",
          body: "Respect redevelopment boundaries, avoid restricted areas and watch others' privacy. Do not fly a drone without clear permission.",
        },
      ],
      faq: [
        { q: "Where is the best photo spot?", a: "The park area gives a full view of the tower. We do not name one best point because site conditions can change with the 2026 works." },
        { q: "Can I use a drone?", a: "Drone use needs valid permission. Do not assume aerial photography is free around a government area." },
        { q: "When is the light best?", a: "Morning and late afternoon generally give softer light for outdoor photos." },
      ],
    },
  },
  {
    slug: "status-kunjungan-menara-pakaya",
    group: "tentang",
    related: ["jam-buka-menara-limboto", "tiket-dan-biaya-menara-pakaya", "sejarah-menara-keagungan-limboto"],
    id: {
      metaTitle: "Status Kunjungan Menara Pakaya: Cek Sebelum Berangkat",
      metaDescription: "Status kunjungan Menara Pakaya per 2026: penataan kawasan berlangsung, akses naik menara belum terverifikasi. Panduan memverifikasi sebelum berangkat.",
      kicker: "Tentang menara",
      h1: "Status kunjungan terkini.",
      lead: "Halaman ini merangkum status kunjungan Menara Pakaya berdasarkan sumber yang kami periksa. Karena informasi dapat berubah, selalu verifikasi melalui peta langsung dan pengelola sebelum berangkat.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Yang sudah diketahui",
          body: "Google Maps menampilkan listing buka 24 jam setiap hari pada 19 Oktober 2026. Ini hanya snapshot listing kawasan, bukan jadwal pasti akses bagian dalam atau layanan.",
        },
        {
          heading: "Yang belum terverifikasi",
          body: "Lift, tangga, lantai pandang, tarif masuk, dan fasilitas dalam belum kami verifikasi sebagai fakta tetap. Masing-masing perlu ditanyakan kepada pengelola saat tiba.",
        },
        {
          heading: "Cara memverifikasi hari ini",
          body: "Gunakan tautan peta langsung untuk status terkini, baca berita resmi Kabupaten Gorontalo, dan tanyakan petugas di lokasi. Jangan mengandalkan ringkasan di situs ini sebagai kepastian.",
        },
      ],
      faq: [
        { q: "Apakah menara buka hari ini?", a: "Listing menunjukkan 24 jam, tetapi itu snapshot kawasan. Untuk akses naik menara, tanyakan pengelola karena belum terverifikasi." },
        { q: "Apakah sedang ada penataan?", a: "Ya, berita Juni 2026 menyebutkan penataan ruang terbuka dan fasilitas masih berlangsung. Kondisi tapak dapat berubah karenanya." },
        { q: "Ke mana memverifikasi?", a: "Gunakan peta langsung dan sumber resmi daerah. Laman ini hanya merangkum, bukan mengganti konfirmasi resmi." },
      ],
    },
    en: {
      metaTitle: "Menara Pakaya Visit Status: Check Before You Go",
      metaDescription: "Menara Pakaya visit status as of 2026: site works ongoing, tower access unverified. How to verify before setting out.",
      kicker: "About the tower",
      h1: "Current visit status.",
      lead: "This page summarises Menara Pakaya's visit status from the sources we checked. Because information can change, always verify through the live map and operator before leaving.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "What is known",
          body: "Google Maps showed a 24-hour daily listing on 19 October 2026. That is only a grounds listing snapshot, not a confirmed indoor-access or service schedule.",
        },
        {
          heading: "What is unverified",
          body: "The lift, stairs, observation level, admission fee and indoor facilities are not verified as fixed facts. Each should be asked of the operator on arrival.",
        },
        {
          heading: "How to verify today",
          body: "Use the live map link for current status, read official Gorontalo Regency news, and ask staff on site. Do not treat this summary as certainty.",
        },
      ],
      faq: [
        { q: "Is the tower open today?", a: "The listing shows 24 hours, but that is a grounds snapshot. For tower access, ask the operator because it is unverified." },
        { q: "Are there works happening?", a: "Yes, June 2026 news described ongoing open-space and facility works. Site conditions may change because of that." },
        { q: "Where do I verify?", a: "Use the live map and official regional sources. This page only summarises, not replacing official confirmation." },
      ],
    },
  },

  // ───────────────────────────── B. Keputusan kunjungan ─────────────────────────────
  {
    slug: "jam-buka-menara-limboto",
    group: "kunjungan",
    related: ["status-kunjungan-menara-pakaya", "tiket-dan-biaya-menara-pakaya", "waktu-terbaik-menara-limboto"],
    id: {
      metaTitle: "Jam Buka Menara Limboto: Daftar 24 Jam ≠ Akses Naik",
      metaDescription: "Jam buka Menara Limboto: Google Maps menampilkan listing 24 jam, tetapi itu snapshot kawasan. Bedakan taman, akses menara, dan fasilitas.",
      kicker: "Rencanakan kunjungan",
      h1: "Jam buka dan batas akses.",
      lead: "Satu poin paling sering salah paham adalah menyamakan listing 24 jam di peta dengan izin masuk ke dalam menara. Halaman ini membedakan ketiganya agar perencanaan tidak meleset.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Listing peta vs akses nyata",
          body: "Pada 19 Oktober 2026, Google Maps menampilkan buka 24 jam setiap hari. Ini snapshot listing landmark/kawasan, bukan jadwal pasti akses bagian dalam atau layanan电梯 dan lantai pandang.",
        },
        {
          heading: "Tiga hal yang berbeda",
          body: "Pisahkan: (1) kunjungan taman luar ruang, (2) akses ke struktur menara, dan (3) operasional fasilitas seperti toilet atau area parkir. Masing-masing dapat punya kondisi berbeda.",
        },
        {
          heading: "Verifikasi saat tiba",
          body: "Tanyakan kepada pengelola tentang jam layanan bagian dalam, biaya, dan batas penataan kawasan. Jangan menjadwalkan naik menara sebagai kepastian.",
        },
      ],
      faq: [
        { q: "Apakah bisa datang kapan saja?", a: "Listing menunjukkan 24 jam, tetapi itu untuk kawasan. Akses naik menara belum terverifikasi, jadi jangan anggap bisa masuk bagian dalam kapan saja." },
        { q: "Jam berapa taman buka?", a: "Ruang terbuka umumnya dapat diakses di siang hari, tetapi penataan 2026 dapat mengubah batas. Konfirmasikan di lokasi." },
        { q: "Mengapa info jam berbeda tiap sumber?", a: "Sumber peta mencatat listing kawasan, bukan jadwal layanan resmi. Perbedaan itu wajar selama akses dalam belum diverifikasi." },
      ],
    },
    en: {
      metaTitle: "Limboto Tower Opening Hours: 24-hour Listing ≠ Tower Access",
      metaDescription: "Limboto Tower opening hours: Google Maps shows a 24-hour listing, but that is a grounds snapshot. Separate the park, tower access and facilities.",
      kicker: "Plan a visit",
      h1: "Opening hours and access limits.",
      lead: "The most common misunderstanding is treating a 24-hour map listing as permission to enter the tower. This page separates the three so planning does not go wrong.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Map listing vs real access",
          body: "On 19 October 2026, Google Maps listed the place as open 24 hours daily. That is a landmark/grounds listing snapshot, not a confirmed schedule for indoor access or lift and observation services.",
        },
        {
          heading: "Three different things",
          body: "Separate: (1) outdoor park visit, (2) access to the tower structure, and (3) facility operations such as toilets or parking. Each may have different conditions.",
        },
        {
          heading: "Verify on arrival",
          body: "Ask the operator about indoor service hours, fees and redevelopment boundaries. Do not schedule going up the tower as a certainty.",
        },
      ],
      faq: [
        { q: "Can I come any time?", a: "The listing shows 24 hours, but that is for the grounds. Tower access is unverified, so do not assume indoor entry at any hour." },
        { q: "What time is the park open?", a: "Open space is generally accessible in daylight, but 2026 works may change boundaries. Confirm on site." },
        { q: "Why do hours differ by source?", a: "Map sources record a grounds listing, not an official service schedule. The difference is expected while indoor access is unverified." },
      ],
    },
  },
  {
    slug: "tiket-dan-biaya-menara-pakaya",
    group: "kunjungan",
    related: ["jam-buka-menara-limboto", "parkir-menara-limboto", "status-kunjungan-menara-pakaya"],
    id: {
      metaTitle: "Tiket & Biaya Menara Pakaya: Konfirmasi di Lokasi",
      metaDescription: "Tiket dan biaya Menara Pakaya belum terverifikasi: masuk kawasan, naik menara, lift, dan parkir. Panduan menanya sebelum membayar.",
      kicker: "Rencanakan kunjungan",
      h1: "Tiket dan biaya.",
      lead: "Situs ini tidak mencantumkan tarif tetap karena belum ditemukan sumber publik yang stabil. Halaman ini menjelaskan jenis biaya yang mungkin ditanya dan cara memverifikasinya.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Jenis biaya yang mungkin ada",
          body: "Bisa meliputi masuk kawasan, naik menara, penggunaan lift, dan parkir. Tidak semua item pasti dikenakan; masing-masing perlu ditanyakan secara terpisah.",
        },
        {
          heading: "Cara menanya dengan aman",
          body: "Tanyakan setiap biaya sebelum membayar, minta kejelasan apakah ada tiket resmi, dan simpan bukti. Hindari membayar ke pihak yang tidak jelas.",
        },
        {
          heading: "Jangan percaya angka dari situs lain",
          body: "Angka tarif di situs lain mungkin usang atau berlaku untuk tempat berbeda. Gunakan konfirmasi di lokasi sebagai satu-satunya acuan yang kami anjurkan.",
        },
      ],
      faq: [
        { q: "Berapa harga tiket masuk?", a: "Belum kami verifikasi. Tanyakan di lokasi dan pastikan ada kejelasan sebelum membayar." },
        { q: "Apakah naik menara berbayar?", a: "Status akses naik menara sendiri belum terverifikasi, apalagi tarifnya. Tanyakan pengelola secara langsung." },
        { q: "Apakah parkir berbayar?", a: "Kapasitas dan biaya parkir dapat berubah; gunakan area yang ditandai atau diarahkan petugas dan tanyakan bila perlu." },
      ],
    },
    en: {
      metaTitle: "Menara Pakaya Tickets & Fees: Confirm On Site",
      metaDescription: "Menara Pakaya tickets and fees are unverified: grounds entry, tower climb, lift and parking. How to ask before paying.",
      kicker: "Plan a visit",
      h1: "Tickets and fees.",
      lead: "This site does not list fixed prices because no stable public source was found. This page explains the kinds of charges you might be asked about and how to verify them.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Possible charge types",
          body: "These may include grounds entry, tower climb, lift use and parking. Not all items are necessarily charged; each should be asked about separately.",
        },
        {
          heading: "How to ask safely",
          body: "Ask about each fee before paying, clarify whether an official ticket exists, and keep a receipt. Avoid paying unclear parties.",
        },
        {
          heading: "Do not trust figures elsewhere",
          body: "Prices on other sites may be outdated or apply to different places. Use on-site confirmation as the only reference we recommend.",
        },
      ],
      faq: [
        { q: "What is the entry ticket price?", a: "Not verified. Ask on site and ensure clarity before paying." },
        { q: "Does going up the tower cost money?", a: "Tower access itself is unverified, let alone its fee. Ask the operator directly." },
        { q: "Is parking paid?", a: "Parking capacity and fees can change; use marked or staff-directed areas and ask if needed." },
      ],
    },
  },
  {
    slug: "parkir-menara-limboto",
    group: "kunjungan",
    related: ["naik-motor-atau-mobil-ke-menara-limboto", "tiket-dan-biaya-menara-pakaya", "fasilitas-sekitar-menara-limboto"],
    id: {
      metaTitle: "Parkir Menara Limboto: Titik Parkir & Cara Aman",
      metaDescription: "Parkir di Menara Limboto: gunakan titik yang ditandai, kapasitas dan biaya bisa berubah, serta Tips menghindari menghalangi jalan umum.",
      kicker: "Rencanakan kunjungan",
      h1: "Parkir di sekitar menara.",
      lead: "Tidak ada data kapasitas resmi yang kami verifikasi, tetapi prinsip aman sama di banyak kawasan kota: gunakan titik parkir yang ditandai dan ikuti arahan petugas.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Gunakan titik yang ditandai",
          body: "Parkir di area yang ditandai atau diarahkan petugas. Kapasitas dan pola akses dapat berubah pada hari ramai atau saat ada acara di kawasan menara.",
        },
        {
          heading: "Hindari jalan umum",
          body: "Jangan memarkir di tepi jalan yang menyumbat lalu lintas, gerbang, atau sirkulasi publik. Keselamatan pejalan kaki dan kendaraan darurat harus diutamakan.",
        },
        {
          heading: "Biaya dan keamanan",
          body: "Biaya serta keamanan kendaraan tidak kami tetapkan sebagai fakta. Tanyakan bila perlu dan jangan tinggalkan barang berharga terlihat.",
        },
      ],
      faq: [
        { q: "Apakah ada lahan parkir khusus?", a: "Gunakan area yang ditandai atau diarahkan petugas. Kami tidak memverifikasi kapasitas pasti karena dapat berubah." },
        { q: "Berapa tarif parkir?", a: "Belum terverifikasi. Tanyakan di lokasi bila ada pungutan." },
        { q: "Boleh parkir di pinggir jalan?", a: "Hindari menyumbat jalan, gerbang, dan sirkulasi publik. Lebih baik gunakan titik parkir resmi yang tersedia." },
      ],
    },
    en: {
      metaTitle: "Parking at Limboto Tower: Bays and Safe Practice",
      metaDescription: "Parking at Limboto Tower: use marked bays, capacity and fees can change, and tips to avoid blocking public roads.",
      kicker: "Plan a visit",
      h1: "Parking around the tower.",
      lead: "We found no verified official capacity data, but the safe principle is the same in many town areas: use marked bays and follow staff directions.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Use marked bays",
          body: "Park in marked or staff-directed areas. Capacity and access patterns can change on busy days or during events at the tower area.",
        },
        {
          heading: "Avoid public roads",
          body: "Do not park at roadside spots that block traffic, gateways or public circulation. Pedestrian and emergency-vehicle safety come first.",
        },
        {
          heading: "Fees and security",
          body: "Vehicle fees and security are not stated by us as facts. Ask if needed and do not leave valuables in sight.",
        },
      ],
      faq: [
        { q: "Is there a dedicated car park?", a: "Use marked or staff-directed areas. We have not verified exact capacity because it can change." },
        { q: "What is the parking rate?", a: "Not verified. Ask on site if any charge applies." },
        { q: "Can I park on the roadside?", a: "Avoid blocking roads, gateways and public circulation. Prefer available official bays." },
      ],
    },
  },
  {
    slug: "aksesibilitas-menara-limboto",
    group: "kunjungan",
    related: ["fasilitas-sekitar-menara-limboto", "menara-limboto-bersama-anak", "parkir-menara-limboto"],
    id: {
      metaTitle: "Aksesibilitas Menara Limboto: Cek Kebutuhan di Lapangan",
      metaDescription: "Aksesibilitas Menara Limboto: jalur masuk, kursi roda, toilet, dan tempat duduk belum terverifikasi. Panduan menanyakannya di lokasi.",
      kicker: "Rencanakan kunjungan",
      h1: "Aksesibilitas dan kebutuhan khusus.",
      lead: "Kondisi aksesibilitas bergantung pada tapak yang mungkin sedang ditata. Halaman ini merangkum jenis kebutuhan yang sebaiknya ditanyakan langsung saat tiba.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Jalur masuk dan permukaan",
          body: "Area luar ruang umumnya dapat dijelajahi, tetapi permukaan dan lebar jalur dapat berubah selama penataan. Pengunjung dengan mobilitas terbatas sebaiknya mengecek jalur yang paling rata.",
        },
        {
          heading: "Toilet dan tempat duduk",
          body: "Ketersediaan toilet, tempat duduk, dan akses kursi roda tidak kami tetapkan sebagai fakta tetap. Tanyakan petugas kawasan tentang lokasi dan jam akses.",
        },
        {
          heading: "Bawa persiapan sendiri",
          body: "Pendamping, alas kaki stabil, dan air minum membantu kunjungan lebih nyaman. Jangan mengasumsikan semua fasilitas selalu tersedia.",
        },
      ],
      faq: [
        { q: "Apakah ramah kursi roda?", a: "Belum terverifikasi. Tanyakan petugas tentang jalur rata dan ketersediaan akses kursi roda di lokasi." },
        { q: "Di mana toilet terdekat?", a: "Tanyakan petugas kawasan; jangan mengasumsikan toilet di dalam menara selalu dibuka." },
        { q: "Adakah tempat duduk istirahat?", a: "Fasilitas istirahat dapat berubah, terutama saat penataan. Siapkan ritme istirahat sendiri saat berjalan." },
      ],
    },
    en: {
      metaTitle: "Limboto Tower Accessibility: Check Needs On Site",
      metaDescription: "Limboto Tower accessibility: entry paths, wheelchairs, toilets and seating are unverified. How to ask on site.",
      kicker: "Plan a visit",
      h1: "Accessibility and special needs.",
      lead: "Accessibility depends on a site that may be under redesign. This page lists the kinds of needs best confirmed directly on arrival.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Entry paths and surfaces",
          body: "The outdoor area is generally walkable, but surfaces and path width can change during works. Visitors with limited mobility should check the flattest route.",
        },
        {
          heading: "Toilets and seating",
          body: "Availability of toilets, seating and wheelchair access is not stated by us as fixed. Ask site staff about location and access hours.",
        },
        {
          heading: "Bring your own preparation",
          body: "Companions, stable footwear and water make the visit more comfortable. Do not assume every facility is always available.",
        },
      ],
      faq: [
        { q: "Is it wheelchair friendly?", a: "Not verified. Ask staff about flat routes and wheelchair access on site." },
        { q: "Where is the nearest toilet?", a: "Ask site staff; do not assume a toilet inside the tower is always open." },
        { q: "Are there rest seats?", a: "Rest facilities can change, especially during works. Plan your own rest rhythm while walking." },
      ],
    },
  },
  {
    slug: "menara-limboto-bersama-anak",
    group: "kunjungan",
    related: ["aksesibilitas-menara-limboto", "itinerary-keluarga-di-limboto", "tempat-makan-ramah-keluarga-di-limboto"],
    id: {
      metaTitle: "Menara Limboto Bersama Anak: Tips Santai & Aman",
      metaDescription: "Kunjungan Menara Limboto dengan anak: jalan di taman luar ruang, awasi ketat, bawa air dan topi, serta rencanakan istirahat.",
      kicker: "Rencanakan kunjungan",
      h1: "Berwisata bersama anak.",
      lead: "Kawasan luar ruang di sekitar menara cocok untuk jalan santai keluarga. Kunci keberhasilan adalah pengawasan, persiapan, dan tidak menganggap akses naik menara sebagai tujuan.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Jalan di area terbuka",
          body: "Anak-anak dapat menikmati berjalan di taman sekitar menara dengan pengawasan. Jaga jarak dari tepi jalan dan area penataan yang mungkin berbahaya.",
        },
        {
          heading: "Persiapan dasar",
          body: "Bawa air minum, topi, tabir surya, dan camilan. Cuaca luar ruang dapat berubah cepat, sehingga istirahat di tempat teduh sangat disarankan.",
        },
        {
          heading: "Jangan janjikan naik menara",
          body: "Karena akses naik menara belum terverifikasi, jangan menjadikannya janji kepada anak. Fokuslah pada pengenalan landmark dan aktivitas luar ruang.",
        },
      ],
      faq: [
        { q: "Apakah cocok untuk balita?", a: "Area terbuka cocok untuk jalan santai, asalkan ada pengawasan dan hindari area penataan." },
        { q: "Di mana istirahat yang teduh?", a: "Gunakan area teduh yang tersedia; jangan asumsikan tempat duduk selalu ada, bawa alas duduk lipat bila perlu." },
        { q: "Bolehkah anak naik menara?", a: "Akses naik menara belum terverifikasi. Jangan jadikan itu rencana pasti." },
      ],
    },
    en: {
      metaTitle: "Limboto Tower With Children: Relaxed, Safe Tips",
      metaDescription: "Visiting Limboto Tower with children: walk the outdoor park, supervise closely, bring water and a hat, and plan rest breaks.",
      kicker: "Plan a visit",
      h1: "Travelling with children.",
      lead: "The open area around the tower suits a relaxed family walk. The keys are supervision, preparation, and not treating tower access as the goal.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Walking in the open area",
          body: "Children can enjoy walking the park around the tower under supervision. Keep distance from roadsides and works areas that may be unsafe.",
        },
        {
          heading: "Basic preparation",
          body: "Bring water, a hat, sunscreen and snacks. Outdoor weather can change quickly, so rest in shade is advised.",
        },
        {
          heading: "Do not promise the climb",
          body: "Because tower access is unverified, do not promise it to children. Focus on landmark recognition and outdoor activity.",
        },
      ],
      faq: [
        { q: "Is it suitable for toddlers?", a: "The open area suits a relaxed walk with supervision; avoid works areas." },
        { q: "Where can we rest in shade?", a: "Use available shaded spots; do not assume seating always exists, bring a fold mat if needed." },
        { q: "Can children go up the tower?", a: "Tower access is unverified. Do not make it a fixed plan." },
      ],
    },
  },
  {
    slug: "waktu-terbaik-menara-limboto",
    group: "kunjungan",
    related: ["menara-limboto-malam-hari", "spot-foto-menara-limboto", "jam-buka-menara-limboto"],
    id: {
      metaTitle: "Waktu Terbaik ke Menara Limboto: Pagi, Sore, & Cuaca",
      metaDescription: "Waktu terbaik mengunjungi Menara Limboto: pagi dan sore lebih nyaman, cek cuaca, serta bedakan kunjungan siang dan malam.",
      kicker: "Rencanakan kunjungan",
      h1: "Kapan sebaiknya datang?",
      lead: "Tidak ada jadwal resmi yang kami verifikasi, tetapi kenyamanan luar ruang umumnya dipengaruhi cahaya dan cuaca. Halaman ini memberi kerangka waktu, bukan jam pasti.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Pagi dan sore",
          body: "Cahaya lebih lembut dan suhu luar ruang biasanya lebih nyaman pada pagi dan sore. Ini juga waktu yang baik untuk memotret menara tanpa silau kuat.",
        },
        {
          heading: "Cek cuaca dulu",
          body: "Gorontalo beriklim tropis dengan hujan yang bisa singkat. Cek prakiraan cuaca hari itu dan bawa payung atau jas hujan kecil serta air minum.",
        },
        {
          heading: "Siang vs malam",
          body: "Siang lebih mudah untuk orientasi kota; malam butuh persiapan pulang dan pencahayaan yang belum pasti. Pilih berdasarkan tujuan utamamu.",
        },
      ],
      faq: [
        { q: "Hari apa paling sepi?", a: "Kami tidak memverifikasi pola keramaian harian. Hari kerja umumnya lebih tenang daripada akhir pekan, tetapi tergantung acara setempat." },
        { q: "Apakah harus hindari musim hujan?", a: "Tidak harus. Hujan di Gorontalo sering singkat; siapkan payung dan jadwal fleksibel." },
        { q: "Kapan foto paling bagus?", a: "Pagi dan sore memberikan cahaya lembut. Hindari siang terik bila tidak suka silau." },
      ],
    },
    en: {
      metaTitle: "Best Time to Visit Limboto Tower: Morning, Afternoon, Weather",
      metaDescription: "Best time to visit Limboto Tower: mornings and afternoons are more comfortable, check the weather, and compare daytime vs night.",
      kicker: "Plan a visit",
      h1: "When should you come?",
      lead: "We found no verified official schedule, but outdoor comfort usually depends on light and weather. This page gives a time framework, not fixed hours.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Morning and afternoon",
          body: "Light is softer and outdoor temperature is usually more comfortable in the morning and late afternoon. This is also good for photographing the tower without strong glare.",
        },
        {
          heading: "Check the weather first",
          body: "Gorontalo has a tropical climate with possible short rain. Check the day's forecast and bring a small umbrella or raincoat plus drinking water.",
        },
        {
          heading: "Daytime vs night",
          body: "Daytime is easier for city orientation; night needs a return plan and lighting that is not certain. Choose based on your main goal.",
        },
      ],
      faq: [
        { q: "Which day is quietest?", a: "We have not verified daily crowd patterns. Weekdays are generally calmer than weekends, but local events matter." },
        { q: "Should I avoid the rainy season?", a: "Not necessarily. Rain in Gorontalo is often brief; bring an umbrella and keep a flexible schedule." },
        { q: "When is the photo best?", a: "Morning and afternoon give soft light. Avoid harsh midday glare if you dislike it." },
      ],
    },
  },
  {
    slug: "fasilitas-sekitar-menara-limboto",
    group: "kunjungan",
    related: ["aksesibilitas-menara-limboto", "parkir-menara-limboto", "taman-menara-limboto"],
    id: {
      metaTitle: "Fasilitas Sekitar Menara Limboto: WC, Tempat Duduk, & Kebutuhan",
      metaDescription: "Fasilitas di sekitar Menara Limboto: WC, tempat duduk, air minum, dan kebutuhan darurat belum terverifikasi. Panduan menanyakannya di lokasi.",
      kicker: "Rencanakan kunjungan",
      h1: "Fasilitas di sekitar menara.",
      lead: "Halaman ini memetakan jenis fasilitas yang lazim dicari pengunjung di kawasan kota, tanpa menjamin ketersediaan atau mempromosikan usaha tertentu.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Kebutuhan dasar",
          body: "WC, tempat duduk, dan air minum termasuk yang sering dicari. Tanyakan petugas kawasan tentang lokasi dan jam akses karena kondisi operasional dapat berubah.",
        },
        {
          heading: "Belanja & ATM",
          body: "Untuk bekal perjalanan, cari toko kebutuhan harian, apotek, atau ATM sesuai waktu kunjungan. Periksa jam operasi langsung pada penyedia layanan.",
        },
        {
          heading: "Bahan bakar & pengisian",
          body: "Bila berkendara, isi bahan bakar sebelum agenda lebih panjang. Ketersediaan pengisian kendaraan listrik tidak kami konfirmasi sebagai fasilitas kawasan.",
        },
      ],
      faq: [
        { q: "Apakah ada WC di dalam menara?", a: "Jangan mengasumsikan toilet di dalam menara selalu dibuka. Tanyakan petugas kawasan tentang toilet terdekat." },
        { q: "Di mana ATM terdekat?", a: "Cari di area kota Limboto sesuai jam operasi; kami tidak mencantumkan satu mesin tertentu." },
        { q: "Apakah ada air minum gratis?", a: "Belum terverifikasi. Bawa air minum sendiri lebih aman untuk kunjungan luar ruang." },
      ],
    },
    en: {
      metaTitle: "Facilities Around Limboto Tower: Toilets, Seating, Essentials",
      metaDescription: "Facilities around Limboto Tower: toilets, seating, water and emergencies are unverified. How to ask on site.",
      kicker: "Plan a visit",
      h1: "Facilities around the tower.",
      lead: "This page maps the types of facilities visitors commonly look for in a town area, without guaranteeing availability or promoting any business.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Basic needs",
          body: "Toilets, seating and drinking water are commonly sought. Ask site staff about location and access hours because operating conditions can change.",
        },
        {
          heading: "Shopping and ATMs",
          body: "For trip supplies, look for daily-needs shops, pharmacies or ATMs at your visit time. Check operating hours directly with the provider.",
        },
        {
          heading: "Fuel and charging",
          body: "If driving, refuel before a longer plan. We have not confirmed EV charging as a site facility.",
        },
      ],
      faq: [
        { q: "Is there a toilet inside the tower?", a: "Do not assume a tower toilet is always open. Ask site staff about the nearest toilet." },
        { q: "Where is the nearest ATM?", a: "Look in the Limboto town area per operating hours; we do not list one specific machine." },
        { q: "Is free drinking water available?", a: "Not verified. Bringing your own water is safer for an outdoor visit." },
      ],
    },
  },

  // ───────────────────────────── C. Transportasi ─────────────────────────────
  {
    slug: "dari-bandara-djalaluddin-ke-menara-limboto",
    group: "transportasi",
    related: ["dari-kota-gorontalo-ke-menara-limboto", "transportasi-umum-ke-menara-limboto", "naik-motor-atau-mobil-ke-menara-limboto"],
    id: {
      metaTitle: "Dari Bandara Djalaluddin ke Menara Limboto",
      metaDescription: "Rute Bandara Djalaluddin ke Menara Limboto: pilih angkutan resmi atau pesan perjalanan, konfirmasikan titik jemput dan ongkos.",
      kicker: "Transportasi",
      h1: "Dari bandara ke menara.",
      lead: "Bandara Djalaluddin adalah pintu udara utama Gorontalo. Dari sana, perjalanan dilanjutkan ke alamat menara di Kayubulan, Limboto, dengan mempertimbangkan jarak dan kondisi jalan.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Pilih moda yang jelas",
          body: "Gunakan angkutan yang beroperasi hari itu atau layanan yang sudah dipesan. Jangan mengandalkan estimasi tarif dari situs lain; konfirmasikan dengan penyedia langsung.",
        },
        {
          heading: "Konfirmasi titik jemput",
          body: "Tanyakan titik penjemputan di bandara, ongkos, dan pengembalian ke penyedia. Catat nama dan kontak agar perjalanan kembali lebih mudah.",
        },
        {
          heading: "Waktu tempuh tidak tetap",
          body: "Waktu tempuh bergantung lalu lintas dan rute. Sisakan waktu ekstra bila tiba malam hari atau saat hujan.",
        },
      ],
      faq: [
        { q: "Berapa lama dari bandara?", a: "Waktu tempuh bervariasi; kami tidak menetapkan angka pasti karena tergantung lalu lintas dan rute hari itu." },
        { q: "Ada transport umum langsung?", a: "Belum ada jadwal terverifikasi dari bandara ke menara. Gunakan taksi atau kendaraan sewa yang dipesan." },
        { q: "Boleh naik kendaraan online?", a: "Bila layanan berbasis aplikasi tersedia di Gorontalo, itu bisa menjadi opsi. Konfirmasikan cakupan dan tarif di aplikasi." },
      ],
    },
    en: {
      metaTitle: "Djalaluddin Airport to Limboto Tower",
      metaDescription: "Route from Djalaluddin Airport to Limboto Tower: choose official transport or pre-book, confirm pickup point and fare.",
      kicker: "Transport",
      h1: "From the airport to the tower.",
      lead: "Djalaluddin Airport is Gorontalo's main air gateway. From there, continue to the tower address in Kayubulan, Limboto, considering distance and road conditions.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Choose a clear mode",
          body: "Use transport operating that day or a pre-booked service. Do not rely on fares estimated on other sites; confirm directly with the provider.",
        },
        {
          heading: "Confirm pickup",
          body: "Ask about the airport pickup point, fare and return arrangement with the provider. Note the name and contact to make the return easier.",
        },
        {
          heading: "Travel time is not fixed",
          body: "Travel time depends on traffic and route. Leave extra time if arriving at night or in rain.",
        },
      ],
      faq: [
        { q: "How long from the airport?", a: "Travel time varies; we do not state an exact figure because it depends on traffic and that day's route." },
        { q: "Is there direct public transport?", a: "No verified schedule from the airport to the tower. Use a taxi or pre-booked vehicle." },
        { q: "Can I use a ride app?", a: "If an app-based service is available in Gorontalo, it can be an option. Confirm coverage and fare in the app." },
      ],
    },
  },
  {
    slug: "dari-kota-gorontalo-ke-menara-limboto",
    group: "transportasi",
    related: ["dari-bandara-djalaluddin-ke-menara-limboto", "transportasi-umum-ke-menara-limboto", "naik-motor-atau-mobil-ke-menara-limboto"],
    id: {
      metaTitle: "Dari Kota Gorontalo ke Menara Limboto",
      metaDescription: "Rute Kota Gorontalo ke Menara Limboto: gunakan peta langsung untuk alamat, taksi, atau kendaraan sewa; konfirmasikan ongkos.",
      kicker: "Transportasi",
      h1: "Dari pusat kota ke menara.",
      lead: "Kota Gorontalo dan Limboto berjarak tidak terlalu jauh, tetapi rute persis bergantung kondisi jalan dan moda yang dipilih. Gunakan peta langsung untuk alamat tepat.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Gunakan peta untuk alamat",
          body: "Tuju Jl. Baso Bobihoe di Kayubulan, Kec. Limboto. Peta langsung membantu menghindari kesalahan alamat yang sering terjadi di situs lain.",
        },
        {
          heading: "Moda yang umum",
          body: "Taksi, kendaraan sewa, atau layanan berbasis aplikasi dapat menjadi pilihan bila tersedia. Konfirmasikan ongkos dan titik jemput sebelum berangkat.",
        },
        {
          heading: "Waktu tempuh fleksibel",
          body: "Siang hari umumnya lebih lancar; sore dan jam sibuk dapat lebih lambat. Sisakan waktu bila menggabungkan dengan tujuan lain.",
        },
      ],
      faq: [
        { q: "Berapa km dari pusat kota?", a: "Kami tidak menetapkan jarak pasti karena rute dapat bervariasi. Gunakan peta langsung untuk estimasi rute harian." },
        { q: "Ada angkutan umum?", a: "Belum ada nomor trayek terverifikasi. Tanyakan terminal atau operator tentang layanan ke Limboto/Kayubulan." },
        { q: "Berapa ongkos taksi?", a: "Tarif bervariasi; konfirmasikan dengan penyedia sebelum naik." },
      ],
    },
    en: {
      metaTitle: "Gorontalo City to Limboto Tower",
      metaDescription: "Route from Gorontalo City to Limboto Tower: use the live map for the address, taxi or hired vehicle; confirm the fare.",
      kicker: "Transport",
      h1: "From the city centre to the tower.",
      lead: "Gorontalo City and Limboto are not far apart, but the exact route depends on road conditions and chosen mode. Use the live map for the precise address.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Use the map for the address",
          body: "Head for Jl. Baso Bobihoe in Kayubulan, Limboto District. The live map helps avoid the address errors common on other sites.",
        },
        {
          heading: "Common modes",
          body: "Taxi, hired vehicle or an app-based service may be options where available. Confirm fare and pickup before leaving.",
        },
        {
          heading: "Flexible travel time",
          body: "Midday is generally smoother; late afternoon and peak hours can be slower. Leave time if combining with other destinations.",
        },
      ],
      faq: [
        { q: "How many km from the centre?", a: "We do not state an exact distance because routes vary. Use the live map for a daily route estimate." },
        { q: "Is there public transport?", a: "No verified route number. Ask a terminal or operator about services to Limboto/Kayubulan." },
        { q: "What is the taxi fare?", a: "Fares vary; confirm with the provider before boarding." },
      ],
    },
  },
  {
    slug: "transportasi-umum-ke-menara-limboto",
    group: "transportasi",
    related: ["dari-kota-gorontalo-ke-menara-limboto", "dari-bandara-djalaluddin-ke-menara-limboto", "naik-motor-atau-mobil-ke-menara-limboto"],
    id: {
      metaTitle: "Transportasi Umum ke Menara Limboto: Apa yang Terverifikasi",
      metaDescription: "Transportasi umum ke Menara Limboto: belum ada jadwal terverifikasi. Tanyakan terminal/operator tentang layanan ke Limboto.",
      kicker: "Transportasi",
      h1: "Transportasi umum.",
      lead: "Hingga pengecekan kami, belum ada jadwal atau nomor trayek terverifikasi langsung ke menara. Halaman ini menjelaskan langkah memverifikasi tanpa mengarang rute.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Belum ada rute terverifikasi",
          body: "Kami tidak mencantumkan nomor angkot atau jadwal tertentu karena belum menemukan sumber stabil. Mengarang rute akan menyesatkan pengunjung.",
        },
        {
          heading: "Tanyakan terminal atau operator",
          body: "Untuk angkutan antarkota atau lokal, tanyakan terminal atau operator tentang layanan ke Limboto/Kayubulan, titik turun, dan sambungan terakhir ke menara.",
        },
        {
          heading: "Sambungan terakhir",
          body: "Bahkan bila ada angkutan ke Limboto, titik turun mungkin masih perlu dilanjutkan dengan kendaraan lain ke alamat menara. Siapkan opsi ini sebelum berangkat.",
        },
      ],
      faq: [
        { q: "Bis apa yang lewat menara?", a: "Belum terverifikasi. Tanyakan terminal atau operator setempat tentang layanan ke Limboto/Kayubulan." },
        { q: "Boleh naik ojek?", a: "Bila layanan ojek tersedia di daerah itu, bisa menjadi sambungan terakhir. Konfirmasikan tarif langsung." },
        { q: "Apakah aman untuk turis?", a: "Gunakan moda resmi atau dipesan. Kami tidak menjamin kondisi angkutan lokal karena bergantung operator setempat." },
      ],
    },
    en: {
      metaTitle: "Public Transport to Limboto Tower: What Is Verified",
      metaDescription: "Public transport to Limboto Tower: no verified schedule yet. Ask terminals/operators about services to Limboto.",
      kicker: "Transport",
      h1: "Public transport.",
      lead: "As of our check, no verified timetable or route number goes directly to the tower. This page explains how to verify without inventing a route.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "No verified route yet",
          body: "We do not list a specific minibus number or schedule because we found no stable source. Inventing a route would mislead visitors.",
        },
        {
          heading: "Ask the terminal or operator",
          body: "For intercity or local transport, ask a terminal or operator about services to Limboto/Kayubulan, drop-off points and the final connection to the tower.",
        },
        {
          heading: "Final connection",
          body: "Even if transport reaches Limboto, the drop-off may still need another vehicle to the tower address. Prepare this option before leaving.",
        },
      ],
      faq: [
        { q: "Which bus passes the tower?", a: "Not verified. Ask the local terminal or operator about services to Limboto/Kayubulan." },
        { q: "Can I take a motorcycle taxi?", a: "If such a service is available locally, it can be the final connection. Confirm the fare directly." },
        { q: "Is it safe for tourists?", a: "Use official or pre-booked modes. We do not guarantee local transport conditions as they depend on the operator." },
      ],
    },
  },
  {
    slug: "naik-motor-atau-mobil-ke-menara-limboto",
    group: "transportasi",
    related: ["parkir-menara-limboto", "dari-kota-gorontalo-ke-menara-limboto", "pulang-dari-menara-limboto-malam-hari"],
    id: {
      metaTitle: "Naik Motor atau Mobil ke Menara Limboto",
      metaDescription: "Rute berkendara ke Menara Limboto: tuju Jl. Baso Bobihoe, pelan di area ramai, gunakan parkir ditandai, dan siapkan bahan bakar.",
      kicker: "Transportasi",
      h1: "Berkendara sendiri.",
      lead: "Kendaraan pribadi memberi fleksibilitas menuju Kayubulan. Halaman ini merangkum praktik aman tanpa menetapkan jarak atau waktu tempuh pasti.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Arah ke alamat",
          body: "Tuju Jl. Baso Bobihoe di Kayubulan, Kec. Limboto. Gunakan peta langsung untuk rute harian karena kondisi jalan dapat berubah.",
        },
        {
          heading: "Di area ramai",
          body: "Dekati pelan-pelan di sekitar menara, gunakan parkir yang ditandai, dan sisakan waktu berjalan dari titik turun bila akses dekat gerbang berubah akibat acara atau penataan.",
        },
        {
          heading: "Persiapan kendaraan",
          body: "Isi bahan bakar sebelum agenda lebih panjang dan periksa kondisi kendaraan. Untuk kendaraan listrik, verifikasi titik pengisian melalui peta terkini.",
        },
      ],
      faq: [
        { q: "Apakah jalannya mudah?", a: "Gunakan peta langsung untuk navigasi; kami tidak menetapkan estimasi jarak karena rute bervariasi." },
        { q: "Di mana parkir?", a: "Gunakan area ditandai atau diarahkan petugas. Kapasitas dapat berubah saat ramai." },
        { q: "Boleh bawa motor?", a: "Ya, kendaraan pribadi termasuk motor umum digunakan; ikuti aturan parkir dan lalu lintas setempat." },
      ],
    },
    en: {
      metaTitle: "Motorbike or Car to Limboto Tower",
      metaDescription: "Driving route to Limboto Tower: head to Jl. Baso Bobihoe, slow in busy areas, use marked parking, and fuel up.",
      kicker: "Transport",
      h1: "Driving yourself.",
      lead: "A private vehicle gives flexibility to Kayubulan. This page gathers safe practice without stating a fixed distance or travel time.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Direction to the address",
          body: "Head for Jl. Baso Bobihoe in Kayubulan, Limboto District. Use the live map for the daily route because road conditions can change.",
        },
        {
          heading: "In busy areas",
          body: "Slow down around the tower, use marked parking, and allow time to walk from the drop-off if gateway access changes for an event or works.",
        },
        {
          heading: "Vehicle preparation",
          body: "Refuel before a longer plan and check the vehicle. For EVs, verify charging points through a current map.",
        },
      ],
      faq: [
        { q: "Is the road easy?", a: "Use the live map for navigation; we do not state a distance estimate because routes vary." },
        { q: "Where do I park?", a: "Use marked or staff-directed areas. Capacity can change when busy." },
        { q: "Can I bring a motorbike?", a: "Yes, private vehicles including motorbikes are common; follow local parking and traffic rules." },
      ],
    },
  },
  {
    slug: "pulang-dari-menara-limboto-malam-hari",
    group: "transportasi",
    related: ["menara-limboto-malam-hari", "itinerary-malam-di-limboto", "naik-motor-atau-mobil-ke-menara-limboto"],
    id: {
      metaTitle: "Pulang dari Menara Limboto Malam Hari",
      metaDescription: "Pulang malam dari Menara Limboto: siapkan transportasi sebelum gelap, angkutan terbatas, dan konfirmasikan perjalanan kembali.",
      kicker: "Transportasi",
      h1: "Pulang di malam hari.",
      lead: "Setelah melihat menara malam hari, transportasi pulang perlu direncanakan lebih awal. Di kota kabupaten, opsi malam bisa lebih terbatas daripada siang.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Siapkan sebelum gelap",
          body: "Atur kendaraan pribadi, taksi, atau layanan berbasis aplikasi sebelum gelap. Jangan menunggu sampai malam untuk mencari opsi pertama kali.",
        },
        {
          heading: "Angkutan terbatas",
          body: "Opsi angkutan umum malam hari di kota kabupaten bisa terbatas. Konfirmasikan perjalanan kembali dengan penyedia sebelum naik.",
        },
        {
          heading: "Keamanan perjalanan",
          body: "Pastikan perangkat terisi, simpan kontak penyedia, dan pilih rute yang kamu kenal. Hindari area sepi bila traveling sendiri.",
        },
      ],
      faq: [
        { q: "Apakah ada taksi malam?", a: "Tersedia bila ada layanan beroperasi; konfirmasikan sebelum gelap karena opsi bisa terbatas." },
        { q: "Berapa ongkos pulang?", a: "Tarif bervariasi; sepakati sebelum naik kendaraan." },
        { q: "Boleh jalan kaki pulang?", a: "Tergantung jarak dan keamanan rute. Kami tidak menyarankan berjalan jauh di malam hari tanpa kepastian." },
      ],
    },
    en: {
      metaTitle: "Getting Back From Limboto Tower at Night",
      metaDescription: "Returning at night from Limboto Tower: arrange transport before dark, limited options, confirm the return trip.",
      kicker: "Transport",
      h1: "Returning after dark.",
      lead: "After seeing the tower at night, the return needs planning ahead. In a regency town, night options can be more limited than daytime.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Arrange before dark",
          body: "Set up a private vehicle, taxi or app-based ride before dark. Do not wait until night to look for options the first time.",
        },
        {
          heading: "Limited transport",
          body: "Late-night public transport in a regency town can be limited. Confirm the return with the provider before boarding.",
        },
        {
          heading: "Trip safety",
          body: "Keep your device charged, save the provider's contact, and choose a route you know. Avoid quiet areas when travelling alone.",
        },
      ],
      faq: [
        { q: "Are night taxis available?", a: "Available if a service operates; confirm before dark because options can be limited." },
        { q: "What is the return fare?", a: "Fares vary; agree before boarding." },
        { q: "Can I walk back?", a: "Depends on distance and route safety. We do not recommend a long walk at night without certainty." },
      ],
    },
  },
  {
    slug: "dari-menara-limboto-ke-danau-limboto",
    group: "transportasi",
    related: ["danau-limboto-dari-menara", "pentadio-resort-dari-menara", "wisata-sejarah-di-limboto"],
    id: {
      metaTitle: "Dari Menara Limboto ke Danau Limboto",
      metaDescription: "Rute Menara Limboto ke Danau Limboto: danau calon tujuan terpisah, verifikasi titik kunjungan dan akses sendiri, bukan anggap tersambung langsung.",
      kicker: "Transportasi",
      h1: "Lanjut ke Danau Limboto.",
      lead: "Danau Limboto disebut dalam profil daerah sebagai kawasan terpisah. Halaman ini membantu menyusun rute tanpa mengasumsikan danau langsung tersambung dari taman menara.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Danau adalah tujuan sendiri",
          body: "Jangan anggap danau bisa dicapai langsung dari taman menara. Periksa titik kunjungan dan aksesnya sendiri melalui peta langsung sebelum berangkat.",
        },
        {
          heading: "Pilih moda dengan jelas",
          body: "Gunakan kendaraan pribadi, taksi, atau layanan yang dipesan. Konfirmasikan titik jemput dan ongkos dengan penyedia.",
        },
        {
          heading: "Gabungkan dengan bijak",
          body: "Bila ingin menggabungkan menara dan danau, susun urutan dan waktu istirahat. Jangan menjanjikan keduanya dalam satu kunjungan singkat tanpa verifikasi jarak.",
        },
      ],
      faq: [
        { q: "Berapa jauh ke danau?", a: "Kami tidak menetapkan jarak pasti. Gunakan peta langsung untuk rute harian dan titik kunjungan danau." },
        { q: "Apakah ada transport langsung?", a: "Belum terverifikasi. Tanyakan operator lokal tentang layanan ke area danau." },
        { q: "Boleh dijadikan satu trip?", a: "Bisa bila diatur dengan verifikasi jarak dan waktu. Jangan anggap keduanya berdekatan otomatis." },
      ],
    },
    en: {
      metaTitle: "From Limboto Tower to Lake Limboto",
      metaDescription: "Route from Limboto Tower to Lake Limboto: the lake is a separate candidate destination; verify its access independently.",
      kicker: "Transport",
      h1: "Onward to Lake Limboto.",
      lead: "Lake Limboto is named in the regional profile as a separate area. This page helps build a route without assuming the lake connects directly from the tower park.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "The lake is its own destination",
          body: "Do not assume the lake is reachable directly from the tower park. Check its visitor point and access independently via the live map before leaving.",
        },
        {
          heading: "Choose a clear mode",
          body: "Use a private vehicle, taxi or pre-booked service. Confirm pickup and fare with the provider.",
        },
        {
          heading: "Combine wisely",
          body: "If combining tower and lake, set the order and rest time. Do not promise both in one short visit without verifying distance.",
        },
      ],
      faq: [
        { q: "How far to the lake?", a: "We do not state an exact distance. Use the live map for the daily route and the lake's visitor point." },
        { q: "Is there direct transport?", a: "Not verified. Ask local operators about services to the lake area." },
        { q: "Can they be one trip?", a: "Yes if arranged with verified distance and time. Do not assume they are automatically close." },
      ],
    },
  },

  // ───────────────────────────── D. Kuliner ─────────────────────────────
  {
    slug: "kuliner-dekat-menara-limboto",
    group: "kuliner",
    related: ["makanan-khas-gorontalo-di-limboto", "zona-khas-limboto", "tempat-makan-ramah-keluarga-di-limboto"],
    id: {
      metaTitle: "Kuliner Dekat Menara Limboto: Panduan Umum",
      metaDescription: "Kuliner di sekitar Menara Limboto: warung, kedai, restoran, dan minimarket. Tanpa rekomendasi usaha tertentu; verifikasi jam buka di lokasi.",
      kicker: "Kuliner sekitar",
      h1: "Makan di sekitar menara.",
      lead: "Kawasan kota Limboto menawarkan pilihan makan dari warung sederhana hingga restoran. Halaman ini membantu menemukan jenis tempat tanpa mempromosikan satu usaha.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Jenis tempat yang umum",
          body: "Cari warung, kedai sederhana, restoran, atau minimarket sesuai kebutuhan. Pertimbangkan membawa air minum saat berjalan di luar ruang.",
        },
        {
          heading: "Waktu makan",
          body: "Sarapan, makan siang, dan makan malam memiliki pola berbeda. Periksa jam operasi langsung pada penyedia karena dapat berubah.",
        },
        {
          heading: "Tanpa promosi usaha",
          body: "Situs ini tidak memilihkan restoran tertentu. Bandingkan berdasarkan rute, jenis masakan, dan kebutuhan kelompokmu sendiri.",
        },
      ],
      faq: [
        { q: "Di mana tempat makan terdekat?", a: "Cari di area kota Limboto sesuai jenis yang kamu inginkan; kami tidak mencantumkan satu nama tertentu." },
        { q: "Apakah ada restoran dekat menara?", a: "Kawasan kota memiliki pilihan, tetapi kami tidak memverifikasi jarak tepat ke menara. Gunakan peta langsung." },
        { q: "Jam buka stabil?", a: "Bervariasi; periksa langsung pada penyedia layanan." },
      ],
    },
    en: {
      metaTitle: "Food Near Limboto Tower: A General Guide",
      metaDescription: "Food around Limboto Tower: eateries, cafés, restaurants and convenience stores. No promotion of specific businesses; verify hours on site.",
      kicker: "Food nearby",
      h1: "Eating around the tower.",
      lead: "The Limboto town area offers choices from simple eateries to restaurants. This page helps find the type of place without promoting any one business.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Common place types",
          body: "Look for warungs, simple cafés, restaurants or convenience stores as needed. Consider carrying water when walking outdoors.",
        },
        {
          heading: "Meal times",
          body: "Breakfast, lunch and dinner have different patterns. Check operating hours directly with the provider as they can change.",
        },
        {
          heading: "No business promotion",
          body: "This site does not pick a specific restaurant. Compare by route, cuisine type and your group's needs.",
        },
      ],
      faq: [
        { q: "Where is the nearest eatery?", a: "Look in the Limboto town area by the type you want; we do not list one specific name." },
        { q: "Are there restaurants near the tower?", a: "The town area has options, but we have not verified the exact distance to the tower. Use the live map." },
        { q: "Are hours stable?", a: "They vary; check directly with the provider." },
      ],
    },
  },
  {
    slug: "zona-khas-limboto",
    group: "kuliner",
    related: ["kuliner-dekat-menara-limboto", "makanan-khas-gorontalo-di-limboto", "oleh-oleh-dan-pasar-limboto"],
    id: {
      metaTitle: "Zona KHAS Limboto: Area Kuliner & Cara Ke Sana",
      metaDescription: "Zona KHAS Limboto sebagai area kuliner lokal: verifikasi keberadaan dan jam buka melalui sumber resmi, serta cara menuju dari menara.",
      kicker: "Kuliner sekitar",
      h1: "Zona KHAS Limboto.",
      lead: "Zona KHAS disebut sebagai area kuliner lokal di Limboto. Karena kami belum memverifikasi detail operasional, halaman ini memberi kerangka verifikasi dan bukan jadwal pasti.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Apa itu Zona KHAS",
          body: "Nama tersebut merujuk pada area kuliner lokal. Kami tidak mencantumkan daftar tenant karena belum memverifikasi secara stabil.",
        },
        {
          heading: "Verifikasi sebelum ke sana",
          body: "Cek keberadaan, jam buka, dan acara melalui sumber resmi atau peta langsung. Jangan menganggap area selalu beroperasi setiap hari.",
        },
        {
          heading: "Rute dari menara",
          body: "Gunakan peta langsung untuk alamat Zona KHAS dan pilih moda yang jelas. Konfirmasikan ongkos bila menggunakan kendaraan sewa.",
        },
      ],
      faq: [
        { q: "Di mana letak Zona KHAS?", a: "Gunakan peta langsung untuk alamat terkini; kami tidak menetapkan lokasi pasti karena dapat berubah." },
        { q: "Jam buka?", a: "Belum terverifikasi. Cek sumber resmi atau peta langsung sebelum datang." },
        { q: "Apa saja yang dijual?", a: "Area kuliner lokal umumnya menawarkan makanan dan minuman daerah; verifikasi jenis tenant di lokasi." },
      ],
    },
    en: {
      metaTitle: "Zona KHAS Limboto: Food Zone & How To Get There",
      metaDescription: "Zona KHAS Limboto as a local food zone: verify existence and hours via official sources, and how to reach it from the tower.",
      kicker: "Food nearby",
      h1: "Zona KHAS Limboto.",
      lead: "Zona KHAS is described as a local food zone in Limboto. Because we have not verified operational details, this page gives a verification framework, not a fixed schedule.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "What Zona KHAS is",
          body: "The name refers to a local food zone. We do not list tenants because we have not verified them stably.",
        },
        {
          heading: "Verify before going",
          body: "Check existence, opening hours and events through official sources or the live map. Do not assume it operates every day.",
        },
        {
          heading: "Route from the tower",
          body: "Use the live map for the current address and choose a clear mode. Confirm fare if using a hired vehicle.",
        },
      ],
      faq: [
        { q: "Where is Zona KHAS?", a: "Use the live map for the current address; we do not state a fixed location because it can change." },
        { q: "Opening hours?", a: "Not verified. Check official sources or the live map before coming." },
        { q: "What is sold there?", a: "A local food zone generally offers regional food and drinks; verify tenant types on site." },
      ],
    },
  },
  {
    slug: "makan-malam-dekat-menara-limboto",
    group: "kuliner",
    related: ["menara-limboto-malam-hari", "itinerary-malam-di-limboto", "tempat-makan-ramah-keluarga-di-limboto"],
    id: {
      metaTitle: "Makan Malam Dekat Menara Limboto",
      metaDescription: "Makan malam di sekitar Menara Limboto: pilih tempat dengan verifikasi jam buka malam, siapkan transportasi pulang, dan hindari tempat sepi.",
      kicker: "Kuliner sekitar",
      h1: "Makan malam sekitar menara.",
      lead: "Setelah melihat menara, makan malam menjadi penutup yang nyaman. Pilih tempat dengan mempertimbangkan jam buka malam dan transportasi pulang.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Cek jam buka malam",
          body: "Tidak semua tempat makan buka larut malam. Verifikasi jam operasi melalui peta langsung atau telepon penyedia sebelum pergi.",
        },
        {
          heading: "Rencanakan pulang",
          body: "Siapkan kendaraan atau taksi sebelum makan malam. Angkutan malam di kota kabupaten bisa terbatas.",
        },
        {
          heading: "Pilih area terang",
          body: "Utamakan tempat dengan area parkir atau jalan yang terang. Hindari area sepi saat traveling malam hari.",
        },
      ],
      faq: [
        { q: "Ada restoran buka malam?", a: "Beberapa tempat mungkin buka malam; verifikasi melalui peta langsung karena jam bervariasi." },
        { q: "Apakah aman makan malam?", a: "Pilih area terang dan siapkan transportasi. Kami tidak menjamin keamanan malam secara umum." },
        { q: "Bagaimana pesan tempat?", a: "Gunakan kontak penyedia bila tersedia; kami tidak mencantumkan satu nama tertentu." },
      ],
    },
    en: {
      metaTitle: "Dinner Near Limboto Tower",
      metaDescription: "Dinner around Limboto Tower: choose places with verified late hours, arrange the return trip, and avoid quiet spots.",
      kicker: "Food nearby",
      h1: "Dinner around the tower.",
      lead: "After seeing the tower, dinner is a comfortable close. Choose a place considering late opening hours and the trip back.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Check late hours",
          body: "Not every eatery is open late. Verify operating hours via the live map or provider phone before going.",
        },
        {
          heading: "Plan the return",
          body: "Arrange a vehicle or taxi before dinner. Late-night transport in a regency town can be limited.",
        },
        {
          heading: "Pick a lit area",
          body: "Prefer places with parking or lit roads. Avoid quiet areas when travelling at night.",
        },
      ],
      faq: [
        { q: "Are there late-night restaurants?", a: "Some may be open late; verify via the live map as hours vary." },
        { q: "Is it safe to dine at night?", a: "Choose lit areas and arrange transport. We do not guarantee general night safety." },
        { q: "How do I book?", a: "Use the provider's contact if available; we do not list one specific name." },
      ],
    },
  },
  {
    slug: "tempat-sarapan-di-limboto",
    group: "kuliner",
    related: ["waktu-terbaik-menara-limboto", "kuliner-dekat-menara-limboto", "itinerary-2-jam-menara-limboto"],
    id: {
      metaTitle: "Tempat Sarapan di Limboto",
      metaDescription: "Sarapan di Limboto sebelum ke menara: cari warung atau kedai pagi, verifikasi jam buka, dan siapkan energi untuk jalan luar ruang.",
      kicker: "Kuliner sekitar",
      h1: "Sarapan di Limboto.",
      lead: "Memulai hari dengan sarapan di Limboto memberi energi sebelum menjelajah menara. Pilih tempat dengan mempertimbangkan jam buka pagi.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Opsi pagi hari",
          body: "Warung atau kedai sederhana sering menyediakan sarapan lebih awal. Verifikasi jam buka melalui peta langsung karena bervariasi.",
        },
        {
          heading: "Sebelum ke menara",
          body: "Sarapan dekat rute menuju Kayubulan menghemat waktu. Bawa air minum untuk kunjungan luar ruang selanjutnya.",
        },
        {
          heading: "Tanpa rekomendasi tertentu",
          body: "Situs ini tidak mencantumkan satu nama warung. Bandingkan berdasarkan kedekatan rute dan jenis sarapan yang diinginkan.",
        },
      ],
      faq: [
        { q: "Di mana sarapan pagi?", a: "Cari warung atau kedai di area Limboto; verifikasi jam buka lewat peta langsung." },
        { q: "Boleh sarapan sebelum menara?", a: "Ya, itu membantu energi untuk jalan luar ruang. Atur waktunya agar tidak terburu-buru." },
        { q: "Apa menu khas sarapan?", a: "Tergantung tempat; makanan daerah Gorontalo dapat dijumpai di halaman makanan khas." },
      ],
    },
    en: {
      metaTitle: "Breakfast Spots in Limboto",
      metaDescription: "Breakfast in Limboto before the tower: find early warungs or cafés, verify hours, and fuel up for the outdoor walk.",
      kicker: "Food nearby",
      h1: "Breakfast in Limboto.",
      lead: "Starting the day with breakfast in Limboto gives energy before exploring the tower. Choose a place considering early opening hours.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Morning options",
          body: "Simple warungs or cafés often serve breakfast earlier. Verify hours via the live map as they vary.",
        },
        {
          heading: "Before the tower",
          body: "Breakfast near the route to Kayubulan saves time. Carry water for the outdoor visit afterwards.",
        },
        {
          heading: "No specific recommendation",
          body: "This site does not list one specific warung. Compare by route proximity and the breakfast type you want.",
        },
      ],
      faq: [
        { q: "Where is early breakfast?", a: "Look for warungs or cafés in the Limboto area; verify hours via the live map." },
        { q: "Can I eat before the tower?", a: "Yes, it helps energy for the outdoor walk. Time it so you are not rushed." },
        { q: "What is a typical breakfast?", a: "Depends on the place; Gorontalo regional food can be found on the local-food page." },
      ],
    },
  },
  {
    slug: "kafe-dekat-menara-limboto",
    group: "kuliner",
    related: ["kuliner-dekat-menara-limboto", "makan-malam-dekat-menara-limboto", "itinerary-malam-di-limboto"],
    id: {
      metaTitle: "Kafe Dekat Menara Limboto",
      metaDescription: "Kafe di sekitar Menara Limboto: tempat istirahat dan minuman, verifikasi keberadaan dan jam buka lewat peta langsung.",
      kicker: "Kuliner sekitar",
      h1: "Kafe di sekitar menara.",
      lead: "Kafe bisa menjadi tempat istirahat sejenak sambil merencanakan rute. Karena kami belum memverifikasi daftar kafe, halaman ini memberi kerangka pencarian.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Cari berdasarkan kebutuhan",
          body: "Gunakan peta langsung untuk menemukan kafe di area Limboto. Filter berdasarkan jarak, jenis minuman, dan suasana yang diinginkan.",
        },
        {
          heading: "Verifikasi jam buka",
          body: "Jam operasi kafe bervariasi. Periksa langsung melalui peta atau kontak penyedia sebelum pergi.",
        },
        {
          heading: "Istirahat yang wajar",
          body: "Gunakan kafe sebagai jeda, bukan tujuan utama, kecuali itu memang rencanamu. Jangan lupa air minum saat beraktivitas luar ruang.",
        },
      ],
      faq: [
        { q: "Di mana kafe terdekat?", a: "Gunakan peta langsung untuk hasil terkini; kami tidak mencantumkan satu nama tertentu." },
        { q: "Apakah buka pagi?", a: "Bervariasi; verifikasi lewat peta langsung." },
        { q: "Boleh sambil bekerja?", a: "Tergantung tempat; kami tidak memverifikasi fasilitas seperti wifi di kafe tertentu." },
      ],
    },
    en: {
      metaTitle: "Cafés Near Limboto Tower",
      metaDescription: "Cafés around Limboto Tower: rest stops and drinks; verify existence and hours via the live map.",
      kicker: "Food nearby",
      h1: "Cafés around the tower.",
      lead: "A café can be a short rest while planning a route. Because we have not verified a café list, this page gives a search framework.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Search by need",
          body: "Use the live map to find cafés in the Limboto area. Filter by distance, drink type and the atmosphere you want.",
        },
        {
          heading: "Verify hours",
          body: "Café hours vary. Check directly via the map or provider contact before going.",
        },
        {
          heading: "A reasonable break",
          body: "Use a café as a pause, not the main goal, unless that is your plan. Do not forget water during outdoor activity.",
        },
      ],
      faq: [
        { q: "Where is the nearest café?", a: "Use the live map for current results; we do not list one specific name." },
        { q: "Open in the morning?", a: "Varies; verify via the live map." },
        { q: "Can I work there?", a: "Depends on the place; we have not verified facilities like wifi at specific cafés." },
      ],
    },
  },
  {
    slug: "makanan-khas-gorontalo-di-limboto",
    group: "kuliner",
    related: ["kuliner-dekat-menara-limboto", "zona-khas-limboto", "oleh-oleh-dan-pasar-limboto"],
    id: {
      metaTitle: "Makanan Khas Gorontalo di Limboto",
      metaDescription: "Makanan khas Gorontalo yang bisa dicari di Limboto: ikan iloni, ayam iloni, bilentango, tabu moitomo, dan lainnya. Verifikasi tempat saji di lokasi.",
      kicker: "Kuliner sekitar",
      h1: "Cita rasa Gorontalo.",
      lead: "Gorontalo memiliki masakan dengan bumbu khas. Halaman ini mengenalkan beberapa hidangan yang sering disebut, bukan daftar restoran tempat menyajikannya.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Hidangan yang sering disebut",
          body: "Di antaranya ikan iloni, ayam iloni, bilentango (sup jagung), tabu moitomo (ikan tumbuk kelapa), sagela, dan pilitode. Nama dan resep bervariasi antar sumber.",
        },
        {
          heading: "Di mana mencobanya",
          body: "Hidangan ini umumnya dijumpai di rumah makan atau warung daerah. Verifikasi ketersediaan di lokasi karena tidak semua tempat menyajikan semua menu.",
        },
        {
          heading: "Tanpa klaim restoran tertentu",
          body: "Situs ini tidak mencantumkan satu restoran sebagai tempat resmi. Bandingkan berdasarkan ulasan dan rute yang kamu percaya.",
        },
      ],
      faq: [
        { q: "Apa makanan khas Gorontalo?", a: "Antara lain ikan iloni, ayam iloni, bilentango, tabu moitomo, sagela, dan pilitode. Sebutan dapat bervariasi." },
        { q: "Di mana mencoba?", a: "Restoran atau warung daerah di Gorontalo; verifikasi menu di lokasi." },
        { q: "Apakah halal?", a: "Masakan lokal umumnya halal, tetapi verifikasi sendiri bila ini penting bagimu." },
      ],
    },
    en: {
      metaTitle: "Gorontalo Specialties in Limboto",
      metaDescription: "Gorontalo dishes you can look for in Limboto: ikan iloni, ayam iloni, bilentango, tabu moitomo and more. Verify serving places on site.",
      kicker: "Food nearby",
      h1: "The taste of Gorontalo.",
      lead: "Gorontalo has cuisine with distinctive spices. This page introduces dishes often mentioned, not a list of restaurants serving them.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Often-mentioned dishes",
          body: "These include ikan iloni, ayam iloni, bilentango (corn soup), tabu moitomo (fish pounded with coconut), sagela and pilitode. Names and recipes vary by source.",
        },
        {
          heading: "Where to try them",
          body: "These dishes are generally found at local restaurants or warungs. Verify availability on site because not every place serves every dish.",
        },
        {
          heading: "No claim of a specific restaurant",
          body: "This site does not name one restaurant as the official spot. Compare by reviews and a route you trust.",
        },
      ],
      faq: [
        { q: "What is Gorontalo's signature food?", a: "Including ikan iloni, ayam iloni, bilentango, tabu moitomo, sagela and pilitode. Terms may vary." },
        { q: "Where can I try them?", a: "Local restaurants or warungs in Gorontalo; verify the menu on site." },
        { q: "Is it halal?", a: "Local cuisine is generally halal, but verify yourself if this matters to you." },
      ],
    },
  },
  {
    slug: "tempat-makan-ramah-keluarga-di-limboto",
    group: "kuliner",
    related: ["menara-limboto-bersama-anak", "itinerary-keluarga-di-limboto", "kuliner-dekat-menara-limboto"],
    id: {
      metaTitle: "Tempat Makan Ramah Keluarga di Limboto",
      metaDescription: "Tempat makan ramah keluarga di Limboto: pilih berdasarkan ruang, menu sederhana, dan kedekatan rute. Tanpa promosi usaha tertentu.",
      kicker: "Kuliner sekitar",
      h1: "Makan bersama keluarga.",
      lead: "Kunjungan dengan anak lebih nyaman bila tempat makan punya ruang dan menu yang mudah. Halaman ini membantu memilih tanpa menyebut nama usaha.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Kriteria ramah keluarga",
          body: "Perhatikan ruang duduk, kemudahan akses, dan ketersediaan menu sederhana. Verifikasi melalui peta langsung karena kondisi tempat berubah.",
        },
        {
          heading: "Dekat rute menara",
          body: "Pilih tempat yang tidak memutar jauh dari rute menuju Kayubulan. Sesuaikan dengan waktu istirahat anak.",
        },
        {
          heading: "Bawa persiapan sendiri",
          body: "Air minum, camilan, dan alas duduk lipat membantu bila fasilitas terbatas. Jangan mengasumsikan semua tempat menyediakan kursi anak.",
        },
      ],
      faq: [
        { q: "Di mana tempat ramah anak?", a: "Cari berdasarkan ruang dan menu lewat peta langsung; kami tidak mencantumkan satu nama." },
        { q: "Apakah ada menu anak?", a: "Bervariasi; tanyakan penyedia secara langsung." },
        { q: "Dekat menara?", a: "Gunakan peta untuk memfilter berdasarkan rute menuju Kayubulan." },
      ],
    },
    en: {
      metaTitle: "Family-Friendly Places to Eat in Limboto",
      metaDescription: "Family-friendly eating in Limboto: choose by space, simple menu and route proximity. No promotion of specific businesses.",
      kicker: "Food nearby",
      h1: "Eating with the family.",
      lead: "A visit with children is easier when the eatery has space and simple options. This page helps choose without naming a business.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Family-friendly criteria",
          body: "Look at seating, ease of access and simple menu availability. Verify via the live map as conditions change.",
        },
        {
          heading: "Near the tower route",
          body: "Choose a place that does not detour far from the route to Kayubulan. Match it with the children's rest time.",
        },
        {
          heading: "Bring your own preparation",
          body: "Water, snacks and a fold mat help if facilities are limited. Do not assume every place has child seats.",
        },
      ],
      faq: [
        { q: "Where are child-friendly places?", a: "Search by space and menu via the live map; we do not list one name." },
        { q: "Is there a kids' menu?", a: "Varies; ask the provider directly." },
        { q: "Close to the tower?", a: "Use the map to filter by the route to Kayubulan." },
      ],
    },
  },
  {
    slug: "oleh-oleh-dan-pasar-limboto",
    group: "kuliner",
    related: ["makanan-khas-gorontalo-di-limboto", "zona-khas-limboto", "kuliner-dekat-menara-limboto"],
    id: {
      metaTitle: "Oleh-oleh & Pasar Limboto",
      metaDescription: "Oleh-oleh dan pasar di Limboto: cari pasar tradisional atau toko oleh-oleh, verifikasi jam buka, dan bawa uang tunai cadangan.",
      kicker: "Kuliner sekitar",
      h1: "Oleh-oleh dan pasar.",
      lead: "Pasar dan toko oleh-oleh membantu membawa pulang cita rasa Gorontalo. Halaman ini memberi kerangka pencarian tanpa menyebut nama toko tertentu.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Jenis oleh-oleh",
          body: "Makanan kering, keripik, atau produk lokal sering dijumpai. Verifikasi jenis dan harga di lokasi karena dapat berubah.",
        },
        {
          heading: "Pasar tradisional",
          body: "Pasar di area Limboto biasanya punya jam operasi pagi hingga siang. Periksa langsung karena pola dapat berbeda tiap pasar.",
        },
        {
          heading: "Pembayaran",
          body: "Siapkan uang tunai cadangan karena tidak semua tempat menerima pembayaran non-tunai. Bawa tas yang aman untuk belanjaan.",
        },
      ],
      faq: [
        { q: "Di mana beli oleh-oleh?", a: "Cari toko atau pasar di area Limboto lewat peta langsung; kami tidak mencantumkan satu nama." },
        { q: "Jam pasar?", a: "Biasanya pagi hingga siang; verifikasi langsung karena bervariasi." },
        { q: "Boleh bayar non-tunai?", a: "Tidak semua tempat mendukung; siapkan tunai cadangan." },
      ],
    },
    en: {
      metaTitle: "Souvenirs & Markets in Limboto",
      metaDescription: "Souvenirs and markets in Limboto: find traditional markets or souvenir shops, verify hours, and carry backup cash.",
      kicker: "Food nearby",
      h1: "Souvenirs and markets.",
      lead: "Markets and souvenir shops help take Gorontalo's flavour home. This page gives a search framework without naming a specific shop.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Types of souvenirs",
          body: "Dried food, crackers or local products are often found. Verify type and price on site as they can change.",
        },
        {
          heading: "Traditional markets",
          body: "Markets in the Limboto area usually operate morning to midday. Check directly because patterns differ per market.",
        },
        {
          heading: "Payment",
          body: "Carry backup cash because not every place accepts non-cash payment. Bring a secure bag for shopping.",
        },
      ],
      faq: [
        { q: "Where to buy souvenirs?", a: "Look for shops or markets in the Limboto area via the live map; we do not list one name." },
        { q: "Market hours?", a: "Usually morning to midday; verify directly as they vary." },
        { q: "Can I pay non-cash?", a: "Not everywhere supports it; carry backup cash." },
      ],
    },
  },

  // ───────────────────────────── E. Wisata sekitar ─────────────────────────────
  {
    slug: "banthayo-poboide-limboto",
    group: "wisata",
    related: ["wisata-sejarah-di-limboto", "taman-budaya-limboto", "danau-limboto-dari-menara"],
    id: {
      metaTitle: "Banthayo Poboide Limboto: Rumah Adat Gorontalo",
      metaDescription: "Banthayo Poboide sebagai rumah adat Gorontalo: verifikasi keberadaan, lokasi, dan akses sebagai calon tujuan terpisah dari menara.",
      kicker: "Wisata sekitar",
      h1: "Banthayo Poboide.",
      lead: "Banthayo Poboide dikenal sebagai rumah adat Gorontalo. Karena kami belum memverifikasi detail kunjungan, halaman ini memberi kerangka verifikasi.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Apa itu Banthayo Poboide",
          body: "Istilah tersebut merujuk pada rumah adat bergaya Gorontalo. Kami tidak mencantumkan alamat pasti karena lokasi dapat bervariasi antar rujukan.",
        },
        {
          heading: "Verifikasi sebelum ke sana",
          body: "Cek lokasi, jam buka, dan akses melalui sumber resmi atau peta langsung. Jangan menganggap tempat selalu terbuka untuk kunjungan.",
        },
        {
          heading: "Hubungan dengan menara",
          body: "Ini adalah calon tujuan budaya terpisah, bukan bagian dari taman menara. Susun rute sendiri bila ingin menggabungkannya.",
        },
      ],
      faq: [
        { q: "Di mana Banthayo Poboide?", a: "Gunakan peta langsung untuk lokasi terkini; kami tidak menetapkan alamat pasti." },
        { q: "Apakah bisa dikunjungi?", a: "Verifikasi melalui sumber resmi; kami belum memastikan akses kunjungan." },
        { q: "Berapa jarak dari menara?", a: "Tergantung lokasi pasti; gunakan peta langsung untuk estimasi rute." },
      ],
    },
    en: {
      metaTitle: "Banthayo Poboide Limboto: Gorontalo Traditional House",
      metaDescription: "Banthayo Poboide as a Gorontalo traditional house: verify existence, location and access as a separate candidate from the tower.",
      kicker: "Nearby attractions",
      h1: "Banthayo Poboide.",
      lead: "Banthayo Poboide is known as a Gorontalo traditional house. Because we have not verified visit details, this page gives a verification framework.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "What Banthayo Poboide is",
          body: "The term refers to a traditional house in Gorontalo style. We do not state a fixed address because location may vary across references.",
        },
        {
          heading: "Verify before going",
          body: "Check location, opening hours and access via official sources or the live map. Do not assume it is always open to visitors.",
        },
        {
          heading: "Relation to the tower",
          body: "This is a separate cultural candidate, not part of the tower park. Build your own route if you want to combine them.",
        },
      ],
      faq: [
        { q: "Where is Banthayo Poboide?", a: "Use the live map for the current location; we do not state a fixed address." },
        { q: "Can it be visited?", a: "Verify through official sources; we have not confirmed visitor access." },
        { q: "How far from the tower?", a: "Depends on the exact location; use the live map for a route estimate." },
      ],
    },
  },
  {
    slug: "danau-limboto-dari-menara",
    group: "wisata",
    related: ["dari-menara-limboto-ke-danau-limboto", "pentadio-resort-dari-menara", "itinerary-sehari-limboto-danau-pentadio"],
    id: {
      metaTitle: "Danau Limboto dari Menara: Rencanakan Kunjungan Danau",
      metaDescription: "Danau Limboto sebagai tujuan terpisah: verifikasi titik kunjungan, akses, dan aktivitas sendiri. Jangan anggap tersambung langsung dari menara.",
      kicker: "Wisata sekitar",
      h1: "Danau Limboto.",
      lead: "Danau Limboto adalah danau besar yang disebut dalam profil daerah. Halaman ini membantu merencanakan kunjungan danau sebagai tujuan sendiri, bukan kelanjutan otomatis dari menara.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Danau sebagai tujuan sendiri",
          body: "Jangan anggap danau langsung tersambung dari taman menara. Periksa titik kunjungan dan aksesnya sendiri melalui peta langsung.",
        },
        {
          heading: "Aktivitas yang umum",
          body: "Danau sering dikaitkan dengan pemandangan, perikanan lokal, dan suasana pagi. Verifikasi aktivitas yang tersedia di lokasi karena dapat berubah.",
        },
        {
          heading: "Waktu terbaik",
          body: "Pagi hari umumnya memberi cahaya dan suasana lebih tenang. Cek cuaca dan akses jalan sebelum berangkat.",
        },
      ],
      faq: [
        { q: "Berapa jarak dari menara?", a: "Kami tidak menetapkan jarak pasti; gunakan peta langsung untuk rute harian." },
        { q: "Apa yang bisa dilakukan?", a: "Pemandangan dan suasana danau umumnya tersedia; verifikasi aktivitas di lokasi." },
        { q: "Apakah ada tiket?", a: "Belum terverifikasi; tanyakan di lokasi bila ada pungutan." },
      ],
    },
    en: {
      metaTitle: "Lake Limboto From the Tower: Plan a Lake Visit",
      metaDescription: "Lake Limboto as a separate destination: verify its visitor point, access and activities independently. Do not assume it connects directly from the tower.",
      kicker: "Nearby attractions",
      h1: "Lake Limboto.",
      lead: "Lake Limboto is a large lake named in the regional profile. This page helps plan a lake visit as its own destination, not an automatic extension of the tower.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "The lake as its own destination",
          body: "Do not assume the lake connects directly from the tower park. Check its visitor point and access independently via the live map.",
        },
        {
          heading: "Common activities",
          body: "The lake is often associated with scenery, local fishing and a calm morning mood. Verify available activities on site as they can change.",
        },
        {
          heading: "Best time",
          body: "Morning generally gives softer light and a calmer mood. Check weather and road access before leaving.",
        },
      ],
      faq: [
        { q: "How far from the tower?", a: "We do not state an exact distance; use the live map for the daily route." },
        { q: "What can I do there?", a: "Scenery and lake mood are generally available; verify activities on site." },
        { q: "Is there a ticket?", a: "Not verified; ask on site if any charge applies." },
      ],
    },
  },
  {
    slug: "pentadio-resort-dari-menara",
    group: "wisata",
    related: ["danau-limboto-dari-menara", "itinerary-sehari-limboto-danau-pentadio", "wisata-sejarah-di-limboto"],
    id: {
      metaTitle: "Pentadio Resort dari Menara Limboto",
      metaDescription: "Pentadio Resort sebagai kawasan rekreasi dekat Limboto: verifikasi lokasi, fasilitas, dan akses sebagai tujuan terpisah.",
      kicker: "Wisata sekitar",
      h1: "Pentadio Resort.",
      lead: "Pentadio dikenal sebagai kawasan rekreasi di sekitar Gorontalo. Karena detail operasional belum kami verifikasi, halaman ini memberi kerangka pencarian.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Kawasan rekreasi",
          body: "Pentadio merujuk pada area rekreasi dengan fasilitas seperti penginapan atau wahana. Kami tidak mencantumkan daftar fasilitas karena belum terverifikasi.",
        },
        {
          heading: "Verifikasi akses",
          body: "Cek lokasi, jam buka, dan jenis fasilitas melalui sumber resmi atau peta langsung. Jangan menganggap selalu terbuka untuk umum.",
        },
        {
          heading: "Gabungkan dengan danau",
          body: "Bila ingin menggabungkan menara, danau, dan Pentadio, susun urutan dan waktu istirahat. Verifikasi jarak masing-masing lewat peta.",
        },
      ],
      faq: [
        { q: "Di mana Pentadio?", a: "Gunakan peta langsung untuk lokasi terkini; kami tidak menetapkan alamat pasti." },
        { q: "Apa fasilitasnya?", a: "Area rekreasi umumnya punya wahana atau penginapan; verifikasi di lokasi." },
        { q: "Berapa jarak dari menara?", a: "Tergantung lokasi pasti; gunakan peta langsung untuk estimasi." },
      ],
    },
    en: {
      metaTitle: "Pentadio Resort From Limboto Tower",
      metaDescription: "Pentadio Resort as a recreation area near Limboto: verify location, facilities and access as a separate destination.",
      kicker: "Nearby attractions",
      h1: "Pentadio Resort.",
      lead: "Pentadio is known as a recreation area around Gorontalo. Because operational details are unverified, this page gives a search framework.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Recreation area",
          body: "Pentadio refers to a recreation area with facilities such as accommodation or rides. We do not list facilities because they are unverified.",
        },
        {
          heading: "Verify access",
          body: "Check location, opening hours and facility types via official sources or the live map. Do not assume it is always open to the public.",
        },
        {
          heading: "Combine with the lake",
          body: "If combining tower, lake and Pentadio, set the order and rest time. Verify each distance via the map.",
        },
      ],
      faq: [
        { q: "Where is Pentadio?", a: "Use the live map for the current location; we do not state a fixed address." },
        { q: "What facilities?", a: "A recreation area generally has rides or accommodation; verify on site." },
        { q: "How far from the tower?", a: "Depends on the exact location; use the live map for an estimate." },
      ],
    },
  },
  {
    slug: "taman-budaya-limboto",
    group: "wisata",
    related: ["banthayo-poboide-limboto", "wisata-sejarah-di-limboto", "rute-budaya-dan-kuliner-limboto"],
    id: {
      metaTitle: "Taman Budaya Limboto: Seni & Kegiatan Budaya",
      metaDescription: "Taman Budaya sebagai ruang seni dan budaya di Gorontalo: verifikasi lokasi, jadwal acara, dan akses sebagai tujuan terpisah.",
      kicker: "Wisata sekitar",
      h1: "Taman Budaya.",
      lead: "Taman Budaya merujuk pada ruang untuk seni dan kegiatan budaya. Halaman ini membantu memverifikasi sebelum menjadikannya tujuan kunjungan.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Ruang budaya",
          body: "Taman budaya umumnya digunakan untuk pertunjukan, pameran, atau kegiatan masyarakat. Kami tidak mencantumkan jadwal karena belum terverifikasi.",
        },
        {
          heading: "Verifikasi acara",
          body: "Cek jadwal dan akses melalui sumber resmi atau peta langsung. Acara bisa bersifat musiman atau insidental.",
        },
        {
          heading: "Rute dari menara",
          body: "Gunakan peta langsung untuk alamat dan pilih moda yang jelas. Sesuaikan dengan waktu kegiatan yang ingin dihadiri.",
        },
      ],
      faq: [
        { q: "Di mana Taman Budaya?", a: "Gunakan peta langsung untuk lokasi terkini; kami tidak menetapkan alamat pasti." },
        { q: "Ada pertunjukan?", a: "Tergantung jadwal; verifikasi lewat sumber resmi." },
        { q: "Apakah berbayar?", a: "Belum terverifikasi; tanyakan penyelenggara acara." },
      ],
    },
    en: {
      metaTitle: "Taman Budaya Limboto: Arts & Cultural Activities",
      metaDescription: "Taman Budaya as a space for arts and culture in Gorontalo: verify location, event schedule and access as a separate destination.",
      kicker: "Nearby attractions",
      h1: "Taman Budaya.",
      lead: "Taman Budaya refers to a space for arts and cultural activities. This page helps verify before making it a visit destination.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Cultural space",
          body: "A cultural park is generally used for performances, exhibitions or community activities. We do not list a schedule because it is unverified.",
        },
        {
          heading: "Verify events",
          body: "Check the schedule and access via official sources or the live map. Events may be seasonal or one-off.",
        },
        {
          heading: "Route from the tower",
          body: "Use the live map for the address and choose a clear mode. Match it with the activity time you want to attend.",
        },
      ],
      faq: [
        { q: "Where is Taman Budaya?", a: "Use the live map for the current location; we do not state a fixed address." },
        { q: "Are there performances?", a: "Depends on schedule; verify via official sources." },
        { q: "Is it paid?", a: "Not verified; ask the event organiser." },
      ],
    },
  },
  {
    slug: "wisata-sejarah-di-limboto",
    group: "wisata",
    related: ["banthayo-poboide-limboto", "sejarah-menara-keagungan-limboto", "taman-budaya-limboto"],
    id: {
      metaTitle: "Wisata Sejarah di Limboto",
      metaDescription: "Wisata sejarah di Limboto: menara, rumah adat, dan situs budaya sebagai tujuan terpisah yang perlu verifikasi masing-masing.",
      kicker: "Wisata sekitar",
      h1: "Jejak sejarah Limboto.",
      lead: "Limboto memiliki beberapa rujukan sejarah dan budaya. Halaman ini merangkum cara menyusun rute tanpa mengarang fakta atau jarak.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Rujukan yang ada",
          body: "Antara lain Menara Keagungan Limboto, rumah adat seperti Banthayo Poboide, dan ruang budaya. Masing-masing butuh verifikasi lokasi dan akses sendiri.",
        },
        {
          heading: "Susun rute mandiri",
          body: "Jangan menganggap semua situs berdekatan. Gunakan peta langsung untuk setiap titik dan hitung waktu tempuh secara realistis.",
        },
        {
          heading: "Verifikasi sebelum pergi",
          body: "Cek keberadaan, jam buka, dan kondisi setiap tempat. Informasi dapat berubah, terutama saat ada kegiatan tertentu.",
        },
      ],
      faq: [
        { q: "Apa situs bersejarah di Limboto?", a: "Antara lain menara, rumah adat, dan ruang budaya. Verifikasi masing-masing lewat peta langsung." },
        { q: "Bisa dijangkau jalan kaki?", a: "Tergantung jarak titik; jangan asumsikan semua berdekatan." },
        { q: "Apakah ada panduan resmi?", a: "Gunakan sumber resmi daerah untuk verifikasi; laman ini hanya merangkum." },
      ],
    },
    en: {
      metaTitle: "Historical Tourism in Limboto",
      metaDescription: "Historical tourism in Limboto: the tower, traditional houses and cultural sites as separate destinations needing individual verification.",
      kicker: "Nearby attractions",
      h1: "Limboto's historical trail.",
      lead: "Limboto has several historical and cultural references. This page summarises how to build a route without inventing facts or distances.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "References that exist",
          body: "These include Menara Keagungan Limboto, traditional houses such as Banthayo Poboide, and cultural spaces. Each needs its own location and access check.",
        },
        {
          heading: "Build your own route",
          body: "Do not assume all sites are close. Use the live map for each point and calculate travel time realistically.",
        },
        {
          heading: "Verify before going",
          body: "Check existence, opening hours and condition of each place. Information can change, especially during specific events.",
        },
      ],
      faq: [
        { q: "What historical sites are in Limboto?", a: "Including the tower, traditional houses and cultural spaces. Verify each via the live map." },
        { q: "Reachable on foot?", a: "Depends on point distance; do not assume all are close." },
        { q: "Is there an official guide?", a: "Use regional official sources to verify; this page only summarises." },
      ],
    },
  },
  {
    slug: "benteng-otanaha-dari-limboto",
    group: "wisata",
    related: ["wisata-sejarah-di-limboto", "dari-kota-gorontalo-ke-menara-limboto", "itinerary-sehari-limboto-danau-pentadio"],
    id: {
      metaTitle: "Benteng Otanaha dari Limboto",
      metaDescription: "Benteng Otanaha sebagai benteng kolonial di Kota Gorontalo: verifikasi lokasi, jam buka, dan akses sebagai tujuan terpisah lebih jauh.",
      kicker: "Wisata sekitar",
      h1: "Benteng Otanaha.",
      lead: "Benteng Otanaha adalah benteng kolonial di Kota Gorontalo dengan pemandangan bukit. Halaman ini membantunya sebagai tujuan lebih jauh yang perlu verifikasi sendiri.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Benteng dengan pemandangan",
          body: "Otanaha dikenal sebagai benteng dengan posisi bukit dan pemandangan sekitar. Kami tidak mencantumkan detail konstruksi karena belum memverifikasi sumber stabil.",
        },
        {
          heading: "Tujuan lebih jauh",
          body: "Ini berada di Kota Gorontalo, bukan di Limboto, sehingga jarak dan waktu tempuh perlu dihitung tersendiri. Gunakan peta langsung untuk rute.",
        },
        {
          heading: "Verifikasi akses",
          body: "Cek jam buka, tiket, dan kondisi jalan melalui sumber resmi atau peta langsung. Jangan menganggap selalu terbuka untuk umum.",
        },
      ],
      faq: [
        { q: "Di mana Benteng Otanaha?", a: "Di Kota Gorontalo; gunakan peta langsung untuk lokasi dan rute dari Limboto." },
        { q: "Berapa jarak dari menara?", a: "Tergantung rute; hitung lewat peta langsung karena berada di kota yang berbeda." },
        { q: "Apakah ada tiket?", a: "Belum terverifikasi; tanyakan di lokasi bila ada pungutan." },
      ],
    },
    en: {
      metaTitle: "Otanaha Fort From Limboto",
      metaDescription: "Otanaha Fort as a colonial fort in Gorontalo City: verify location, hours and access as a farther separate destination.",
      kicker: "Nearby attractions",
      h1: "Otanaha Fort.",
      lead: "Otanaha Fort is a colonial fort in Gorontalo City with a hilltop view. This page treats it as a farther destination needing its own verification.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Fort with a view",
          body: "Otanaha is known as a fort with a hilltop position and surrounding view. We do not list construction details because we have not verified a stable source.",
        },
        {
          heading: "A farther destination",
          body: "It is in Gorontalo City, not Limboto, so distance and travel time must be calculated separately. Use the live map for the route.",
        },
        {
          heading: "Verify access",
          body: "Check opening hours, tickets and road condition via official sources or the live map. Do not assume it is always open to the public.",
        },
      ],
      faq: [
        { q: "Where is Otanaha Fort?", a: "In Gorontalo City; use the live map for location and route from Limboto." },
        { q: "How far from the tower?", a: "Depends on route; calculate via the live map as it is in a different city." },
        { q: "Is there a ticket?", a: "Not verified; ask on site if any charge applies." },
      ],
    },
  },
  {
    slug: "desa-wisata-religi-bongo-dari-limboto",
    group: "wisata",
    related: ["wisata-sejarah-di-limboto", "banthayo-poboide-limboto", "rute-budaya-dan-kuliner-limboto"],
    id: {
      metaTitle: "Desa Wisata Religi Bongo dari Limboto",
      metaDescription: "Desa Wisata Religi Bongo sebagai tujuan budaya-religius: verifikasi keberadaan, lokasi, dan akses sebagai calon tujuan terpisah.",
      kicker: "Wisata sekitar",
      h1: "Desa Wisata Religi Bongo.",
      lead: "Desa wisata religi sering dijadikan tujuan budaya dan keagamaan di Gorontalo. Karena kami belum memverifikasi detail, halaman ini memberi kerangka pencarian hati-hati.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Konsep desa wisata religi",
          body: "Istilah ini merujuk pada desa yang mengembangkan potensi budaya dan keagamaan sebagai tujuan wisata. Kami tidak mencantumkan nama atau alamat pasti.",
        },
        {
          heading: "Verifikasi keberadaan",
          body: "Cek keberadaan, lokasi, dan akses melalui sumber resmi atau peta langsung. Jangan menganggap tempat selalu siap menerima pengunjung.",
        },
        {
          heading: "Etika kunjungan",
          body: "Bila mengunjungi situs religius, hormati aturan berpakaian dan tata tertib setempat. Tanyakan izin sebelum memotret.",
        },
      ],
      faq: [
        { q: "Di mana desa wisata religi Bongo?", a: "Gunakan peta langsung dan sumber resmi untuk verifikasi; kami tidak menetapkan lokasi pasti." },
        { q: "Apakah bisa dikunjungi?", a: "Verifikasi melalui sumber resmi; kami belum memastikan akses kunjungan." },
        { q: "Apa yang bisa dilihat?", a: "Bergantung pengembangan desa; verifikasi jenis kegiatan di lokasi." },
      ],
    },
    en: {
      metaTitle: "Bongo Religious Tourism Village From Limboto",
      metaDescription: "Bongo religious tourism village as a cultural-religious destination: verify existence, location and access as a separate candidate.",
      kicker: "Nearby attractions",
      h1: "Bongo Religious Tourism Village.",
      lead: "Religious tourism villages are often promoted as cultural and faith-based destinations in Gorontalo. Because we have not verified details, this page gives a cautious search framework.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "The concept",
          body: "The term refers to a village developing cultural and religious potential as a tourism destination. We do not state a specific name or address.",
        },
        {
          heading: "Verify existence",
          body: "Check existence, location and access via official sources or the live map. Do not assume the place is always ready for visitors.",
        },
        {
          heading: "Visit etiquette",
          body: "If visiting a religious site, respect local dress and conduct rules. Ask permission before photographing.",
        },
      ],
      faq: [
        { q: "Where is the Bongo religious tourism village?", a: "Use the live map and official sources to verify; we do not state a fixed location." },
        { q: "Can it be visited?", a: "Verify through official sources; we have not confirmed visitor access." },
        { q: "What can be seen?", a: "Depends on village development; verify activity types on site." },
      ],
    },
  },

  // ───────────────────────────── F. Itinerary ─────────────────────────────
  {
    slug: "jalan-kaki-sekitar-menara-limboto",
    group: "itinerary",
    related: ["itinerary-2-jam-menara-limboto", "taman-menara-limboto", "waktu-terbaik-menara-limboto"],
    id: {
      metaTitle: "Jalan Kaki Sekitar Menara Limboto",
      metaDescription: "Rute jalan kaki di sekitar Menara Limboto: keliling taman, foto dari jarak aman, dan istirahat. Tanpa mengklaim akses ke dalam menara.",
      kicker: "Itinerary Limboto",
      h1: "Jalan kaki di sekitar menara.",
      lead: "Berjalan kaki di sekitar menara memberi cara santai mengenal landmark kota. Halaman ini menyusun rute luar ruang tanpa mengklaim akses ke dalam struktur.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Mulai dari gerbang",
          body: "Awali dari gerbang dan area taman di sekitar menara. Jaga jarak dari tepi jalan dan area penataan yang mungkin berbahaya.",
        },
        {
          heading: "Titik foto aman",
          body: "Gunakan area taman untuk memotret seluruh struktur dari jarak wajar. Hindari sudut sepi dan jangan menghalangi lalu lintas.",
        },
        {
          heading: "Ritme istirahat",
          body: "Sediakan waktu istirahat di tempat teduh dan minum air. Jangan memaksakan jarak jauh di cuaca panas.",
        },
      ],
      faq: [
        { q: "Berapa lama jalan kaki?", a: "Keliling taman umumnya 30–60 menit; sesuaikan dengan kondisi dan cuaca." },
        { q: "Aman untuk lansia?", a: "Area terbuka umumnya nyaman, asalkan hindari area penataan dan istirahat cukup." },
        { q: "Boleh masuk menara?", a: "Akses dalam belum terverifikasi; jalan kaki difokuskan di area luar ruang." },
      ],
    },
    en: {
      metaTitle: "Walking Around Limboto Tower",
      metaDescription: "Walking route around Limboto Tower: circle the park, photograph from a safe distance, and rest. No claim of tower interior access.",
      kicker: "Limboto itineraries",
      h1: "Walking around the tower.",
      lead: "Walking around the tower is a relaxed way to know the civic landmark. This page builds an outdoor route without claiming access to the structure.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Start at the gateway",
          body: "Begin at the gateway and park area around the tower. Keep distance from roadsides and works areas that may be unsafe.",
        },
        {
          heading: "Safe photo points",
          body: "Use the park area to photograph the whole structure from a reasonable distance. Avoid quiet corners and do not block traffic.",
        },
        {
          heading: "Rest rhythm",
          body: "Allow rest in shade and drink water. Do not force a long distance in hot weather.",
        },
      ],
      faq: [
        { q: "How long is the walk?", a: "A park loop is generally 30–60 minutes; adjust to conditions and weather." },
        { q: "Safe for seniors?", a: "Open area is generally comfortable, provided works areas are avoided and rest is enough." },
        { q: "Can I enter the tower?", a: "Indoor access is unverified; the walk focuses on the outdoor area." },
      ],
    },
  },
  {
    slug: "itinerary-2-jam-menara-limboto",
    group: "itinerary",
    related: ["jalan-kaki-sekitar-menara-limboto", "tempat-sarapan-di-limboto", "waktu-terbaik-menara-limboto"],
    id: {
      metaTitle: "Itinerary 2 Jam Menara Limboto",
      metaDescription: "Rencana 2 jam di Menara Limboto: sarapan, jalan taman, foto, dan istirahat. Contoh urutan, bukan jadwal resmi.",
      kicker: "Itinerary Limboto",
      h1: "Itinerary dua jam.",
      lead: "Bagi yang punya waktu singkat, dua jam cukup untuk mengenal menara dari luar. Ini contoh urutan yang bisa disesuaikan, bukan kepastian layanan.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Contoh urutan",
          body: "0:00 sarapan ringan di area Limboto · 0:30 tiba dan jelajahi taman · 1:00 foto dari jarak aman · 1:30 istirahat dan minum · 2:00 lanjut tujuan lain.",
        },
        {
          heading: "Yang perlu dibawa",
          body: "Air minum, topi, dan kamera ponsel. Jangan mengandalkan fasilitas dalam yang belum terverifikasi.",
        },
        {
          heading: "Sesuaikan dengan kondisi",
          body: "Tunda bila hujan lebat atau ada penataan kawasan. Ubah urutan bila ingin menyertakan makan siang.",
        },
      ],
      faq: [
        { q: "Cukup 2 jam?", a: "Untuk kenalan luar ruang, ya. Bila ingin ke danau atau kota, butuh lebih lama." },
        { q: "Boleh sisipkan makan?", a: "Bisa; sesuaikan urutan dan waktu istirahat." },
        { q: "Apakah harus pagi?", a: "Tidak harus, tetapi pagi dan sore lebih nyaman untuk luar ruang." },
      ],
    },
    en: {
      metaTitle: "2-Hour Limboto Tower Itinerary",
      metaDescription: "A 2-hour plan at Limboto Tower: breakfast, park walk, photos and rest. A sample order, not an official schedule.",
      kicker: "Limboto itineraries",
      h1: "A two-hour itinerary.",
      lead: "With little time, two hours is enough to meet the tower from outside. This is a sample order you can adjust, not a service guarantee.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Sample order",
          body: "0:00 light breakfast in Limboto · 0:30 arrive and explore the park · 1:00 photos from a safe distance · 1:30 rest and drink · 2:00 move to another goal.",
        },
        {
          heading: "What to bring",
          body: "Water, a hat and a phone camera. Do not rely on unverified indoor facilities.",
        },
        {
          heading: "Adjust to conditions",
          body: "Delay if heavy rain or site works occur. Change the order if you want to include lunch.",
        },
      ],
      faq: [
        { q: "Is 2 hours enough?", a: "For an outdoor introduction, yes. The lake or city needs longer." },
        { q: "Can I fit a meal?", a: "Yes; adjust the order and rest time." },
        { q: "Must it be morning?", a: "No, but morning and afternoon are more comfortable outdoors." },
      ],
    },
  },
  {
    slug: "itinerary-setengah-hari-limboto",
    group: "itinerary",
    related: ["itinerary-2-jam-menara-limboto", "kuliner-dekat-menara-limboto", "wisata-sejarah-di-limboto"],
    id: {
      metaTitle: "Itinerary Setengah Hari di Limboto",
      metaDescription: "Rencana setengah hari di Limboto: menara, kuliner lokal, dan satu tujuan budaya. Contoh rute, verifikasi jarak masing-masing.",
      kicker: "Itinerary Limboto",
      h1: "Itinerary setengah hari.",
      lead: "Setengah hari memungkinkan menara digabung dengan kuliner dan satu situs budaya. Halaman ini memberi contoh urutan, bukan kepastian jarak antar-titik.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Contoh urutan",
          body: "Pagi: sarapan · menara dan taman · makan siang lokal · satu tujuan budaya seperti rumah adat atau taman budaya · kembali sebelum gelap.",
        },
        {
          heading: "Verifikasi tiap titik",
          body: "Gunakan peta langsung untuk setiap alamat dan hitung waktu tempuh. Jangan menganggap semua berdekatan.",
        },
        {
          heading: "Fleksibel",
          body: "Siapkan opsi bila cuaca buruk atau satu tempat tutup. Utamakan kenyamanan dan transportasi pulang.",
        },
      ],
      faq: [
        { q: "Cukup setengah hari?", a: "Untuk menara + kuliner + satu situs, cukup bila jarak terverifikasi lewat peta." },
        { q: "Boleh tambah danau?", a: "Bisa, tetapi butuh waktu lebih; pertimbangkan itinerary sehari." },
        { q: "Bagaimana kalau hujan?", a: "Pilih kuliner atau ruang budaya tertutup; sesuaikan urutan." },
      ],
    },
    en: {
      metaTitle: "Half-Day Limboto Itinerary",
      metaDescription: "A half-day plan in Limboto: tower, local food and one cultural site. A sample route; verify each distance.",
      kicker: "Limboto itineraries",
      h1: "Half-day itinerary.",
      lead: "A half day lets the tower combine with food and one cultural site. This page gives a sample order, not certainty about distances between points.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Sample order",
          body: "Morning: breakfast · tower and park · local lunch · one cultural site such as a traditional house or cultural park · return before dark.",
        },
        {
          heading: "Verify each point",
          body: "Use the live map for each address and calculate travel time. Do not assume all are close.",
        },
        {
          heading: "Be flexible",
          body: "Prepare options if weather is bad or a place is closed. Prioritise comfort and the return trip.",
        },
      ],
      faq: [
        { q: "Is half a day enough?", a: "For tower + food + one site, yes if distances are verified via the map." },
        { q: "Can I add the lake?", a: "Yes, but it needs more time; consider the full-day itinerary." },
        { q: "What if it rains?", a: "Choose food or an enclosed cultural space; adjust the order." },
      ],
    },
  },
  {
    slug: "itinerary-sehari-limboto-danau-pentadio",
    group: "itinerary",
    related: ["danau-limboto-dari-menara", "pentadio-resort-dari-menara", "itinerary-setengah-hari-limboto"],
    id: {
      metaTitle: "Itinerary Sehari: Menara, Danau & Pentadio",
      metaDescription: "Rencana sehari di Limboto: menara, Danau Limboto, dan Pentadio. Contoh urutan dengan verifikasi jarak dan transportasi masing-masing.",
      kicker: "Itinerary Limboto",
      h1: "Itinerary sehari penuh.",
      lead: "Sehari penuh memungkinkan menara digabung dengan danau dan Pentadio. Karena jarak antar-titik belum terverifikasi, halaman ini menekankan verifikasi lewat peta.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Contoh urutan",
          body: "Pagi: menara dan taman · siang: kuliner lokal · sore: Danau Limboto · senja: Pentadio · kembali dengan transportasi yang sudah diatur.",
        },
        {
          heading: "Verifikasi jarak",
          body: "Gunakan peta langsung untuk setiap titik. Jangan menganggap danau dan Pentadio berdekatan dengan menara secara otomatis.",
        },
        {
          heading: "Transportasi",
          body: "Siapkan kendaraan pribadi atau sewa yang nyaman untuk jarak lebih panjang. Konfirmasikan perjalanan pulang sebelum gelap.",
        },
      ],
      faq: [
        { q: "Realistis sehari?", a: "Bisa bila jarak tiap titik diverifikasi lewat peta dan waktu diatur longgar." },
        { q: "Harus urut menara dulu?", a: "Tidak; sesuaikan dengan cuaca dan jam buka masing-masing tujuan." },
        { q: "Berapa moda terbaik?", a: "Kendaraan pribadi atau sewa lebih fleksibel untuk rute panjang ini." },
      ],
    },
    en: {
      metaTitle: "Full-Day Itinerary: Tower, Lake & Pentadio",
      metaDescription: "A full-day plan in Limboto: tower, Lake Limboto and Pentadio. Sample order with verified distances and transport.",
      kicker: "Limboto itineraries",
      h1: "A full-day itinerary.",
      lead: "A full day can combine the tower with the lake and Pentadio. Because distances between points are unverified, this page stresses map verification.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Sample order",
          body: "Morning: tower and park · midday: local food · afternoon: Lake Limboto · late: Pentadio · return with arranged transport.",
        },
        {
          heading: "Verify distances",
          body: "Use the live map for each point. Do not assume the lake and Pentadio are automatically near the tower.",
        },
        {
          heading: "Transport",
          body: "Prepare a private or hired vehicle comfortable for longer distances. Confirm the return before dark.",
        },
      ],
      faq: [
        { q: "Is a day realistic?", a: "Yes if each point's distance is verified via the map and time is kept loose." },
        { q: "Must the tower be first?", a: "No; match weather and each destination's hours." },
        { q: "Best mode?", a: "Private or hired vehicle is more flexible for this longer route." },
      ],
    },
  },
  {
    slug: "itinerary-malam-di-limboto",
    group: "itinerary",
    related: ["menara-limboto-malam-hari", "makan-malam-dekat-menara-limboto", "pulang-dari-menara-limboto-malam-hari"],
    id: {
      metaTitle: "Itinerary Malam di Limboto",
      metaDescription: "Rencana malam di Limboto: lihat menara malam, makan malam, dan pulang aman. Siapkan transportasi sebelum gelap.",
      kicker: "Itinerary Limboto",
      h1: "Itinerary malam hari.",
      lead: "Malam hari di Limboto cocok untuk suasana lain menara dan makan malam. Kunci utama adalah transportasi pulang yang sudah diatur.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Contoh urutan",
          body: "Sore: tiba dan lihat menara · senja: foto luar ruang · malam: makan di area terang · pulang dengan transportasi yang sudah diatur.",
        },
        {
          heading: "Keamanan malam",
          body: "Gunakan area terang, hindari sudut sepi, dan pastikan perangkat serta kontak penyedia tersimpan.",
        },
        {
          heading: "Transportasi pulang",
          body: "Atur taksi atau kendaraan pribadi sebelum gelap. Angkutan umum malam bisa terbatas di kota kabupaten.",
        },
      ],
      faq: [
        { q: "Aman untuk malam?", a: "Gunakan area terang dan siapkan transportasi. Kami tidak menjamin keamanan malam secara umum." },
        { q: "Di mana makan malam?", a: "Pilih tempat dengan verifikasi jam buka malam; lihat halaman makan malam." },
        { q: "Bagaimana pulang?", a: "Siapkan taksi atau kendaraan sebelum gelap." },
      ],
    },
    en: {
      metaTitle: "Evening Itinerary in Limboto",
      metaDescription: "An evening plan in Limboto: see the tower at night, have dinner, and return safely. Arrange transport before dark.",
      kicker: "Limboto itineraries",
      h1: "Evening itinerary.",
      lead: "Evening in Limboto suits a different mood of the tower and dinner. The key is arranged return transport.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Sample order",
          body: "Late afternoon: arrive and see the tower · dusk: outdoor photos · evening: dine in a lit area · return with arranged transport.",
        },
        {
          heading: "Night safety",
          body: "Use lit areas, avoid quiet corners, and keep your device and provider contact saved.",
        },
        {
          heading: "Return transport",
          body: "Arrange a taxi or private vehicle before dark. Late public transport can be limited in a regency town.",
        },
      ],
      faq: [
        { q: "Safe for the evening?", a: "Use lit areas and arrange transport. We do not guarantee general night safety." },
        { q: "Where to dine?", a: "Pick a place with verified late hours; see the dinner page." },
        { q: "How to return?", a: "Arrange a taxi or vehicle before dark." },
      ],
    },
  },
  {
    slug: "itinerary-keluarga-di-limboto",
    group: "itinerary",
    related: ["menara-limboto-bersama-anak", "tempat-makan-ramah-keluarga-di-limboto", "itinerary-2-jam-menara-limboto"],
    id: {
      metaTitle: "Itinerary Keluarga di Limboto",
      metaDescription: "Rencana keluarga di Limboto: jalan taman, istirahat cukup, makan ramah anak, dan tidak janjikan naik menara.",
      kicker: "Itinerary Limboto",
      h1: "Itinerary keluarga.",
      lead: "Kunjungan keluarga lebih nyaman bila ritme disesuaikan dengan anak. Fokus pada aktivitas luar ruang yang aman dan tidak memaksakan akses menara.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Contoh urutan",
          body: "Sarapan · jalan di taman menara dengan pengawasan · istirahat teduh · makan siang ramah keluarga · kembali sebelum capek.",
        },
        {
          heading: "Persiapan anak",
          body: "Bawa air, camilan, topi, dan alas duduk. Jangan mengasumsikan semua fasilitas tersedia di lokasi.",
        },
        {
          heading: "Tanpa janji naik menara",
          body: "Karena akses dalam belum terverifikasi, jadikan pengenalan landmark tujuan utama, bukan naik menara.",
        },
      ],
      faq: [
        { q: "Cocok untuk balita?", a: "Ya, asalkan ada pengawasan dan hindari area penataan." },
        { q: "Di mana istirahat?", a: "Gunakan area teduh; bawa alas bila perlu." },
        { q: "Berapa lama cukup?", a: "Sekitar 2 jam untuk jalan santai bersama anak." },
      ],
    },
    en: {
      metaTitle: "Family Itinerary in Limboto",
      metaDescription: "A family plan in Limboto: park walk, enough rest, child-friendly meal, and no promise of tower climb.",
      kicker: "Limboto itineraries",
      h1: "Family itinerary.",
      lead: "A family visit is more comfortable when the pace fits children. Focus on safe outdoor activity without forcing tower access.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Sample order",
          body: "Breakfast · supervised walk in the tower park · shaded rest · family-friendly lunch · return before tiredness.",
        },
        {
          heading: "Child preparation",
          body: "Bring water, snacks, a hat and a seat mat. Do not assume all facilities are available on site.",
        },
        {
          heading: "No tower-climb promise",
          body: "Because indoor access is unverified, make landmark recognition the main goal, not going up.",
        },
      ],
      faq: [
        { q: "Suitable for toddlers?", a: "Yes, with supervision and avoiding works areas." },
        { q: "Where to rest?", a: "Use shaded spots; bring a mat if needed." },
        { q: "How long is enough?", a: "About 2 hours for a relaxed walk with children." },
      ],
    },
  },
  {
    slug: "itinerary-hari-hujan-limboto",
    group: "itinerary",
    related: ["kuliner-dekat-menara-limboto", "taman-budaya-limboto", "itinerary-setengah-hari-limboto"],
    id: {
      metaTitle: "Itinerary Hari Hujan di Limboto",
      metaDescription: "Rencana saat hujan di Limboto: utamakan kuliner tertutup, ruang budaya, dan hindari jalan lama di luar ruang.",
      kicker: "Itinerary Limboto",
      h1: "Itinerary hari hujan.",
      lead: "Hujan di Gorontalo sering singkat, tetapi bila sedang turun, pilih aktivitas tertutup. Halaman ini memberi alternatif tanpa mengarang fasilitas.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Prioritaskan ruang tertutup",
          body: "Pilih kuliner di dalam ruangan atau ruang budaya bila tersedia. Verifikasi lewat peta langsung karena tidak semua tempat tertutup.",
        },
        {
          heading: "Singkat di luar ruang",
          body: "Bila ingin melihat menara, lakukan sebentar dengan payung dan jangan memaksakan jalan lama saat hujan deras.",
        },
        {
          heading: "Fleksibel",
          body: "Siapkan opsi bila satu tempat tutup atau penuh. Utamakan kenyamanan dan transportasi pulang yang kering.",
        },
      ],
      faq: [
        { q: "Boleh ke menara saat hujan?", a: "Bisa sebentar dengan payung; hindari jalan lama saat hujan deras." },
        { q: "Apa alternatif tertutup?", a: "Kuliner dalam ruangan atau ruang budaya bila tersedia; verifikasi lewat peta." },
        { q: "Hujan lama di Gorontalo?", a: "Biasanya singkat, tetapi bervariasi; cek prakiraan cuaca harian." },
      ],
    },
    en: {
      metaTitle: "Rainy Day Itinerary in Limboto",
      metaDescription: "A rainy-day plan in Limboto: prioritise enclosed food, cultural spaces, and avoid long outdoor walks.",
      kicker: "Limboto itineraries",
      h1: "Rainy day itinerary.",
      lead: "Rain in Gorontalo is often brief, but when it falls, choose enclosed activities. This page gives alternatives without inventing facilities.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Prioritise enclosed spaces",
          body: "Choose indoor dining or a cultural space if available. Verify via the live map because not every place is enclosed.",
        },
        {
          heading: "Brief outdoor time",
          body: "If you want to see the tower, do it briefly with an umbrella and avoid long walks in heavy rain.",
        },
        {
          heading: "Be flexible",
          body: "Prepare options if a place is closed or full. Prioritise comfort and a dry return.",
        },
      ],
      faq: [
        { q: "Can I go to the tower in rain?", a: "Briefly with an umbrella; avoid long walks in heavy rain." },
        { q: "What enclosed alternatives?", a: "Indoor dining or cultural space if available; verify via the map." },
        { q: "Long rain in Gorontalo?", a: "Usually brief, but varies; check the daily forecast." },
      ],
    },
  },
  {
    slug: "rute-budaya-dan-kuliner-limboto",
    group: "itinerary",
    related: ["makanan-khas-gorontalo-di-limboto", "taman-budaya-limboto", "wisata-sejarah-di-limboto"],
    id: {
      metaTitle: "Rute Budaya & Kuliner Limboto",
      metaDescription: "Rute budaya dan kuliner di Limboto: gabungkan hidangan khas, rumah adat, dan ruang budaya. Contoh urutan dengan verifikasi masing-masing.",
      kicker: "Itinerary Limboto",
      h1: "Rute budaya dan kuliner.",
      lead: "Limboto menawarkan cita rasa dan warisan budaya yang bisa dirangkai dalam satu hari. Halaman ini memberi contoh rute tanpa mengarang jarak antar-titik.",
      updated: UPDATED_ID,
      sections: [
        {
          heading: "Contoh urutan",
          body: "Sarapan khas · menara sebagai penanda kota · kuliner siang · rumah adat atau taman budaya · oleh-oleh sebelum pulang.",
        },
        {
          heading: "Verifikasi tiap titik",
          body: "Gunakan peta langsung untuk alamat dan jam buka. Jangan menganggap semua berdekatan secara otomatis.",
        },
        {
          heading: "Nikmati tanpa terburu-buru",
          body: "Sediakan waktu antara tujuan agar cita rasa dan budaya benar-benar terasa. Sesuaikan dengan cuaca.",
        },
      ],
      faq: [
        { q: "Bisa sehari penuh?", a: "Ya, bila jarak tiap titik diverifikasi lewat peta." },
        { q: "Di mana cicipi kuliner khas?", a: "Restoran atau warung daerah; verifikasi menu di lokasi." },
        { q: "Harus urut?", a: "Tidak; susun berdasarkan jam buka dan cuaca." },
      ],
    },
    en: {
      metaTitle: "Cultural & Culinary Route in Limboto",
      metaDescription: "A cultural and culinary route in Limboto: combine local dishes, traditional houses and cultural spaces. Sample order with verification.",
      kicker: "Limboto itineraries",
      h1: "Cultural and culinary route.",
      lead: "Limboto offers flavour and heritage that can be strung into one day. This page gives a sample route without inventing distances between points.",
      updated: UPDATED_EN,
      sections: [
        {
          heading: "Sample order",
          body: "Local breakfast · tower as a city marker · midday food · traditional house or cultural park · souvenirs before returning.",
        },
        {
          heading: "Verify each point",
          body: "Use the live map for addresses and hours. Do not assume all are automatically close.",
        },
        {
          heading: "Enjoy without rushing",
          body: "Leave time between goals so flavour and culture are really felt. Adjust to weather.",
        },
      ],
      faq: [
        { q: "Can it be a full day?", a: "Yes, if each point's distance is verified via the map." },
        { q: "Where to taste local food?", a: "Local restaurants or warungs; verify the menu on site." },
        { q: "Must it be in order?", a: "No; arrange by opening hours and weather." },
      ],
    },
  },
];

export const topicSlugs: string[] = topics.map((t) => t.slug);

export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function topicAlternates(slug: string): { id: string; en: string } {
  return { id: `/${slug}/`, en: `/en/${slug}/` };
}
