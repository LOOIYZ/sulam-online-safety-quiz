/**
 * Bilingual question bank for the SULAM Online Safety & Deepfake quiz.
 *
 * - tier "easy": based on the talk and demo slides (used for questions 1-10)
 * - tier "hard": scenario / analysis questions that go beyond the slides (used for questions 11-18)
 * - Each player gets a random 10 easy + 8 hard, in random order, with shuffled options (see App.jsx).
 *
 * Writing rules for this bank (keep them when adding questions):
 * 1. The question text and options must never reveal the answer to this question or any other question.
 * 2. A fact that is the answer to one question (e.g. the hotline number) must not appear in another
 *    question's text, options or explanation.
 * 3. Keep the correct option about the same length as the wrong ones.
 */

const LETTERS = ['a', 'b', 'c', 'd'];

// opts: [ [ms, en, isCorrect], ... ]  (en may be omitted by passing null to reuse ms)
function make(id, tier, category, labelMs, labelEn, qMs, qEn, opts, expMs, expEn) {
  return {
    id,
    tier,
    category,
    categoryLabel: { ms: labelMs, en: labelEn },
    question: { ms: qMs, en: qEn },
    options: opts.map(([ms, en, isCorrect], i) => ({
      id: LETTERS[i],
      text: { ms, en: en ?? ms },
      isCorrect: Boolean(isCorrect)
    })),
    explanation: { ms: expMs, en: expEn }
  };
}

/* ====================== EASY (slide based) ====================== */
const easy = [
  make('e1', 'easy', 'statistics',
    'Statistik Scam', 'Scam Statistics',
    'Berapakah jumlah kerugian akibat penipuan dalam talian yang direkodkan di Malaysia pada tahun 2025?',
    'How much was lost to online scams in Malaysia in 2025?',
    [
      ['RM50 Juta', 'RM50 Million'],
      ['RM500 Juta', 'RM500 Million'],
      ['RM2.97 Bilion', 'RM2.97 Billion', true],
      ['RM10.9 Bilion', 'RM10.9 Billion']
    ],
    'Rakyat Malaysia kehilangan RM2.97 bilion akibat scam pada tahun 2025. Mencegah jauh lebih berkesan daripada cuba mendapatkan semula wang yang sudah hilang.',
    'Malaysians lost RM2.97 billion to scams in 2025. Preventing a scam is far more effective than trying to recover money that is already gone.'
  ),

  make('e2', 'easy', 'fake_authority',
    'Panggilan Palsu', 'Fake Authority Calls',
    'Seseorang menelefon mengaku pegawai PDRM atau LHDN, mengugut waran tangkap dan menyuruh anda memindahkan wang serta memberi kod TAC/OTP. Apakah tindakan yang betul?',
    'A caller claims to be from PDRM or LHDN, threatens an arrest warrant and tells you to transfer money and give your TAC/OTP. What is the right action?',
    [
      ['Ikut arahan sepenuhnya supaya akaun tidak dibekukan oleh pihak berkuasa', 'Follow the instructions fully so your account is not frozen by the authorities'],
      ['Putuskan panggilan kerana agensi sebenar tidak minta OTP atau wang', 'Hang up, because real agencies never ask for OTP or money', true],
      ['Minta pemanggil mengurangkan jumlah wang jaminan yang dituntut itu', 'Ask the caller to reduce the bail amount that is being demanded'],
      ['Berikan OTP sahaja tetapi enggan memindahkan sebarang wang', 'Give only the OTP but refuse to transfer any money']
    ],
    'PDRM, LHDN, JPJ dan mahkamah tidak pernah menelefon untuk meminta pindahan wang ke akaun peribadi atau kod OTP. Ugutan dan desakan ialah ciri utama penipu.',
    'PDRM, LHDN, JPJ and the courts never call to ask for transfers to personal accounts or OTP codes. Threats and pressure are the hallmark of scammers.'
  ),

  make('e3', 'easy', 'apk_scam',
    'Bungkusan Palsu & APK', 'Fake Parcel & APK',
    'Anda menerima WhatsApp tentang bungkusan tersangkut bersama fail bernama PosLaju_Tracking.apk. Mengapakah memasang fail ini berbahaya?',
    'You receive a WhatsApp about a stuck parcel with a file named PosLaju_Tracking.apk. Why is installing this file dangerous?',
    [
      ['Ia hanya memenuhkan ruang simpanan telefon anda', 'It only fills up your phone storage'],
      ['Ia boleh mencuri SMS, log masuk bank dan kod OTP anda', 'It can steal your SMS, bank logins and OTP codes', true],
      ['Ia menukar nada dering dan latar skrin tanpa kebenaran', 'It changes your ringtone and wallpaper without permission'],
      ['Ia memperlahankan sambungan internet selama sehari', 'It slows down your internet connection for a day']
    ],
    'Fail APK dari luar kedai aplikasi rasmi tidak disahkan. Selepas dipasang, ia boleh membaca SMS anda termasuk kod OTP bank dan menghantarnya kepada penipu.',
    'APK files from outside the official app store are unverified. Once installed, they can read your SMS, including bank OTPs, and forward them to scammers.'
  ),

  make('e4', 'easy', 'phone_clinic',
    'Klinik Telefon', 'Phone Clinic',
    'Dalam Klinik Telefon, tetapan Android manakah yang perlu disekat supaya fail berbahaya tidak boleh dipasang secara tidak sengaja?',
    'In the Phone Clinic, which Android setting should be blocked so harmful files cannot be installed by accident?',
    [
      ['Wi-Fi Calling (Panggilan Wi-Fi)', 'Wi-Fi Calling'],
      ['Install Unknown Apps', 'Install Unknown Apps', true],
      ['Bluetooth Pairing (Sambungan Bluetooth)', 'Bluetooth Pairing'],
      ['Auto-Update Apps', 'Auto-Update Apps']
    ],
    'Dengan menyekat tetapan ini, telefon Android anda akan menolak pemasangan fail APK yang dimuat turun melalui WhatsApp, Telegram atau pelayar web.',
    'With this setting blocked, your Android phone refuses to install APK files downloaded through WhatsApp, Telegram or a web browser.'
  ),

  make('e5', 'easy', 'phishing',
    'Semak Pautan', 'Check the Link',
    'Manakah antara pautan berikut ialah portal bantuan kerajaan Malaysia yang sah?',
    'Which of these links is a legitimate Malaysian government aid portal?',
    [
      ['https://bantuan-tunai-gov.xyz/login', null],
      ['https://semakan-str-2026.online/daftar', null],
      ['https://www.ekasih.gov.my', null, true],
      ['https://bantu4n-terkini-c75rcvg.vercel.app', null]
    ],
    'Portal rasmi agensi kerajaan Malaysia berakhir dengan .gov.my. Pautan yang berakhir dengan hujung lain seperti .xyz atau .online ialah laman penipuan.',
    'Official Malaysian government portals end with .gov.my. Links with other endings such as .xyz or .online are phishing sites.'
  ),

  make('e6', 'easy', 'fake_str',
    'Iklan STR Palsu', 'Fake STR Ad',
    'Satu iklan tajaan menawarkan semakan bantuan RM1,200 untuk penerima STR. Laman itu meminta kod 5 digit yang dihantar oleh Telegram ke telefon anda. Apakah sebenarnya yang penipu cuba lakukan?',
    'A sponsored ad offers an RM1,200 STR aid check. The page asks for the 5-digit code Telegram sends to your phone. What are the scammers really trying to do?',
    [
      ['Mengesahkan akaun Telegram anda layak menerima bantuan', 'Confirm that your Telegram account qualifies for the aid'],
      ['Mengambil alih akaun Telegram anda untuk menipu kenalan anda', 'Take over your Telegram account to scam your contacts', true],
      ['Mendaftarkan anda ke dalam kumpulan bantuan penduduk PPR', 'Register you in a PPR residents aid group'],
      ['Menghantar mesej tahniah automatik kepada senarai kenalan anda', 'Send an automatic congratulations message to your contacts']
    ],
    'Kod 5 digit itu ialah kod log masuk akaun Telegram anda. Sesiapa yang memilikinya boleh mengawal akaun anda dan memujuk kenalan anda memindahkan wang.',
    'That 5-digit code is the login code for your Telegram account. Whoever has it can control your account and persuade your contacts to send money.'
  ),

  make('e7', 'easy', 'telegram_recovery',
    'Akaun Telegram Dirampas', 'Hijacked Telegram Account',
    'Jiran anda tersilap memasukkan kod log masuk Telegram ke laman palsu. Apakah langkah segera yang perlu dibuat dalam aplikasi Telegram?',
    'Your neighbour entered their Telegram login code on a fake site. What immediate step should be taken inside the Telegram app?',
    [
      ['Buang aplikasi Telegram dan beli telefon baharu', 'Delete Telegram and buy a brand new phone'],
      ['Buka Settings > Devices dan tekan Terminate All Other Sessions', 'Open Settings > Devices > Terminate All Other Sessions', true],
      ['Tunggu tiga hari sehingga akaun pulih dengan sendiri', 'Wait three days for the account to recover by itself'],
      ['Hantar mesej kepada semua kumpulan supaya tidak membalas', 'Message every group asking people not to reply']
    ],
    'Menamatkan semua sesi lain akan mengeluarkan peranti penipu yang sedang mengawal atau mengintip akaun anda serta-merta.',
    'Terminating all other sessions immediately kicks out any scammer device that is controlling or watching your account.'
  ),

  make('e8', 'easy', 'voice_clone',
    'Klon Suara AI', 'AI Voice Cloning',
    'Berapa lama rakaman suara seseorang di media sosial yang diperlukan oleh teknologi AI masa kini untuk mengklon suaranya?',
    'How much of a person\'s voice recording on social media does modern AI need to clone their voice?',
    [
      ['Sekurang-kurangnya 24 jam rakaman', 'At least 24 hours of recording'],
      ['Sekurang-kurangnya 1 jam rakaman', 'At least 1 hour of recording'],
      ['Sekitar 10 saat rakaman', 'About 10 seconds of recording', true],
      ['Sekitar 10 minit rakaman', 'About 10 minutes of recording']
    ],
    'Alat klon suara AI hanya memerlukan klip pendek daripada video TikTok atau Reels untuk menghasilkan suara tiruan yang meyakinkan.',
    'AI voice cloning tools only need a short clip from a TikTok or Reel to produce a convincing copy of a voice.'
  ),

  make('e9', 'easy', 'deepfake_call',
    'Panggilan Video Palsu', 'Fake Video Call',
    'Anda menerima panggilan video daripada "ahli keluarga" yang menangis dan meminta RM1,500 dipindahkan ke akaun bank yang anda tidak kenali. Apakah tindakan terbaik?',
    'You get a video call from a "family member" who is crying and asks for RM1,500 to be sent to a bank account you do not recognise. What is the best action?',
    [
      ['Pindahkan segera kerana tidak sanggup mendengar mereka menangis', 'Transfer straight away because you cannot bear to hear them cry'],
      ['Letak telefon dan hubungi nombor biasa mereka untuk memastikan', 'Hang up and call their usual number to confirm', true],
      ['Minta mereka menghantar swafoto memegang kad pengenalan', 'Ask them to send a selfie holding their ID card'],
      ['Sekat nombor itu selama-lamanya tanpa menyemak', 'Block the number permanently without checking']
    ],
    'Tanda amaran ialah pergerakan bibir yang tidak seiring dengan suara, cerita kecemasan dan akaun bank asing. Sahkan sentiasa dengan menghubungi nombor sebenar mereka.',
    'Warning signs are lip movements that do not match the voice, an emergency story and an unfamiliar bank account. Always verify by calling their real number.'
  ),

  make('e10', 'easy', 'action_plan',
    'Pelan Tindakan Utama', 'Core Action Plan',
    'Apakah tiga langkah utama yang diajar dalam program ini untuk melindungi diri daripada penipuan dalam talian?',
    'What are the three core steps taught in this programme to protect yourself from online scams?',
    [
      ['Percaya, Bayar, Kongsi', 'Believe, Pay, Share'],
      ['Muat Turun, Buka, Terima', 'Download, Open, Accept'],
      ['Berhenti, Semak, Lapor', 'Stop, Check, Report', true],
      ['Balas, Sahkan, Hantar', 'Reply, Confirm, Send']
    ],
    'Berhenti sebelum bertindak melulu, Semak dengan menghubungi nombor sebenar, dan Lapor segera jika anda sudah ditipu.',
    'Stop before acting rashly, Check by contacting the real number, and Report quickly if you have already been scammed.'
  ),

  make('e11', 'easy', 'nsrc_hotline',
    'Talian Kecemasan Scam', 'Scam Hotline',
    'Apakah nombor talian National Scam Response Centre (NSRC) yang perlu dihubungi segera jika wang telah dipindahkan kepada penipu?',
    'What is the number of the National Scam Response Centre (NSRC) that you should call immediately if money has been sent to a scammer?',
    [
      ['999', null],
      ['994', null],
      ['997', null, true],
      ['112', null]
    ],
    'Nombor NSRC ialah 997. NSRC bekerjasama dengan bank dan polis untuk membekukan akaun penerima sebelum wang dikeluarkan, jadi bertindak cepat meningkatkan peluang wang diselamatkan.',
    'The NSRC number is 997. The NSRC works with banks and the police to freeze the recipient account before the money is withdrawn, so acting fast improves the chance of saving your money.'
  ),

  make('e12', 'easy', 'evidence_action',
    'Bukti & Laporan', 'Evidence & Report',
    'Selepas menghubungi NSRC, apakah dua langkah penting yang seterusnya bagi mangsa penipuan?',
    'After contacting the NSRC, what are the next two important steps for a scam victim?',
    [
      ['Simpan bukti dan resit, kemudian buat laporan polis', 'Save evidence and receipts, then file a police report', true],
      ['Set semula telefon ke tetapan kilang dan buang kad SIM lama', 'Factory reset the phone and throw away the old SIM card'],
      ['Tunggu enam bulan sebelum memberitahu sesiapa dalam keluarga', 'Wait six months before telling anyone in the family'],
      ['Balas penipu di media sosial dan marahi mereka secara terbuka', 'Reply to the scammer on social media and scold them publicly']
    ],
    'Tangkapan skrin sembang, nombor penipu dan resit bank ialah bukti penting. Laporan polis rasmi diperlukan supaya siasatan boleh dijalankan.',
    'Chat screenshots, the scammer\'s numbers and bank receipts are key evidence. An official police report is needed so an investigation can start.'
  ),

  make('e13', 'easy', 'deepfake_def',
    'Apa Itu Deepfake', 'What Is a Deepfake',
    'Apakah yang dimaksudkan dengan "deepfake"?',
    'What is meant by "deepfake"?',
    [
      ['Perisian yang menyalin kata laluan daripada pelayar web', 'Software that copies passwords from a web browser'],
      ['Media palsu janaan AI yang meniru wajah atau suara orang sebenar', 'AI-made fake media that copies a real face or voice', true],
      ['Teknik menyunting gambar dengan mengubah cahaya dan warna', 'A technique of editing photos by changing light and colour'],
      ['Kaedah memampatkan video supaya saiz fail lebih kecil', 'A method of compressing video to make the file smaller']
    ],
    'Deepfake ialah media sintetik janaan kecerdasan buatan yang sukar dibezakan daripada yang asli oleh mata dan telinga kasar, lalu digunakan penipu untuk menyamar.',
    'A deepfake is AI-generated synthetic media that is hard to tell from the real thing by eye and ear, which scammers use to impersonate people.'
  ),

  make('e14', 'easy', 'deepfake_visual',
    'Kecacatan Visual', 'Visual Flaws',
    'Antara berikut, manakah tanda visual yang boleh membantu mengesan video deepfake?',
    'Which of these is a visual sign that can help you spot a deepfake video?',
    [
      ['Video dirakam menggunakan kamera telefon pintar', 'The video was recorded with a smartphone camera'],
      ['Video mengandungi muzik latar sepanjang rakaman', 'The video has background music throughout'],
      ['Jari atau anggota badan kelihatan tidak semula jadi', 'Fingers or body parts look unnatural', true],
      ['Video dimuat naik pada waktu malam hari', 'The video was uploaded late at night']
    ],
    'Deepfake sering gagal pada butiran seperti jari, gigi, tepi muka, posisi badan, dan gambar yang kabur atau tidak logik. Perhatikan butiran ini sebelum percaya.',
    'Deepfakes often fail on details such as fingers, teeth, face edges, body position, and blurry or illogical images. Look at these details before you believe a video.'
  ),

  make('e15', 'easy', 'gan',
    'Cara Deepfake Berfungsi', 'How Deepfakes Work',
    'Prinsip asas deepfake ialah Generative Adversarial Network (GAN). Bagaimanakah ia berfungsi?',
    'The basic principle behind deepfakes is the Generative Adversarial Network (GAN). How does it work?',
    [
      ['Seorang pengendali melukis semula setiap bingkai video secara manual', 'An operator redraws every single video frame by hand'],
      ['Satu AI menjana gambar palsu, satu lagi mencari kelemahannya', 'One AI makes fake images, another hunts for flaws', true],
      ['Gambar asal disalin terus ke dalam video tanpa sebarang ubah suai', 'The original photo is copied straight into the video unchanged'],
      ['Pengguna memilih satu wajah daripada pangkalan data awam tanpa AI', 'The user picks a face from a public database without any AI']
    ],
    'Dalam GAN, satu AI terus menjana gambar palsu dan satu lagi terus mencari kelemahannya. Pusingan berulang ini menjadikan gambar palsu semakin meyakinkan.',
    'In a GAN, one AI keeps generating fake images while another keeps finding their flaws. This repeated contest makes the fakes more and more convincing.'
  ),

  make('e16', 'easy', 'parcel_action',
    'Mesej Bungkusan', 'Parcel Message',
    'Anda menerima mesej daripada nombor tidak dikenali tentang bungkusan tertangguh, bersama pautan untuk "semak status". Apakah tindakan terbaik?',
    'You receive a message from an unknown number about a delayed parcel, with a link to "check the status". What is the best action?',
    [
      ['Tekan pautan untuk melihat sama ada ia nampak sah', 'Tap the link to see whether the page looks genuine'],
      ['Padam mesej dan sekat pengirim tanpa menekan pautan', 'Delete the message and block the sender', true],
      ['Balas mesej untuk bertanya sama ada ia benar', 'Reply to the sender to ask whether it is real'],
      ['Hantar pautan kepada keluarga supaya mereka semak', 'Forward the link to family so they can check it']
    ],
    'Jangan tekan, jangan balas. Memadam dan menyekat ialah cara paling selamat kerana pautan itu mungkin membawa ke laman palsu atau memasang perisian berniat jahat.',
    'Do not tap and do not reply. Deleting and blocking is safest because the link may lead to a fake site or install malicious software.'
  ),

  make('e17', 'easy', 'whatsapp_2fa',
    'WhatsApp 2FA', 'WhatsApp 2FA',
    'Apakah fungsi pengesahan dua langkah (2FA) pada WhatsApp?',
    'What does two-step verification (2FA) do on WhatsApp?',
    [
      ['Menghalang orang lain mengambil tangkapan skrin sembang anda', 'Stops other people from taking screenshots of your chats'],
      ['Memadam mesej anda secara automatik selepas dua hari', 'Automatically deletes your messages after two days'],
      ['Meminta PIN 6 digit apabila WhatsApp didaftar pada telefon lain', 'Asks for a 6-digit PIN when set up on another phone', true],
      ['Menyembunyikan status dalam talian anda daripada semua orang', 'Hides your online status from everyone you know']
    ],
    'Dengan 2FA, penjenayah yang berjaya mendapatkan kod SMS anda masih tidak dapat mengambil alih akaun WhatsApp anda tanpa PIN 6 digit itu. Jangan kongsi PIN dengan sesiapa.',
    'With 2FA, a criminal who obtains your SMS code still cannot take over your WhatsApp account without that 6-digit PIN. Never share the PIN with anyone.'
  ),

  make('e18', 'easy', 'bank_link',
    'Pautan Bank', 'Bank Link',
    'Manakah antara pautan berikut ialah laman log masuk Maybank yang sah?',
    'Which of these links is the genuine Maybank login site?',
    [
      ['https://maybank2u-secure.vercel.app', null],
      ['https://www.maybank2u.com.my', null, true],
      ['https://maybank-update.online/login', null],
      ['https://maybank2u-verify.top/login', null]
    ],
    'Laman bank di Malaysia berakhir dengan .com.my selepas nama bank. Tambahan seperti -secure, -verify atau -update pada nama laman ialah helah penipu.',
    'Malaysian bank sites end with .com.my right after the bank name. Add-ons such as -secure, -verify or -update in the site name are scammer tricks.'
  ),

  make('e19', 'easy', 'urgency',
    'Taktik Desakan', 'Pressure Tactics',
    'Mengapakah penipu sering mendesak anda bertindak dalam masa singkat, seperti "bayar hari ini" atau "tutup dalam 1 jam"?',
    'Why do scammers often rush you to act quickly, with lines like "pay today" or "closes in 1 hour"?',
    [
      ['Supaya anda panik dan tidak sempat berfikir atau menyemak', 'So you panic and have no time to think or check', true],
      ['Kerana sistem mereka hanya beroperasi untuk tempoh yang singkat', 'Because their system only runs for a short time'],
      ['Untuk memberi anda peluang mendapat diskaun yang sebenar', 'To give you a chance at a genuine discount'],
      ['Kerana undang-undang mewajibkan semua bayaran dibuat segera', 'Because the law requires every payment to be made immediately']
    ],
    'Tekanan masa dan rasa takut membuatkan orang bertindak tanpa berfikir. Apabila anda berhenti seketika, anda ada masa untuk menyemak.',
    'Time pressure and fear make people act without thinking. When you pause for a moment, you have time to check.'
  ),

  make('e20', 'easy', 'verify_channel',
    'Cara Menyemak', 'How to Verify',
    'Anda menerima SMS "bank" yang berkata akaun anda akan disekat dan menyuruh anda menghubungi nombor dalam SMS itu. Bagaimanakah cara menyemak yang betul?',
    'You receive a "bank" SMS saying your account will be blocked and telling you to call the number in the SMS. What is the correct way to check?',
    [
      ['Dail nombor yang tertera dalam SMS untuk bertanya', 'Call the number shown in the SMS to ask'],
      ['Tekan pautan untuk melihat sama ada laman itu seperti bank', 'Tap the link to see if the page looks like the bank'],
      ['Balas SMS dan minta mereka sahkan nama penuh anda', 'Reply to the SMS and ask them to confirm your full name'],
      ['Abaikan SMS, hubungi bank melalui nombor di belakang kad anda', 'Ignore the SMS and call the number on your bank card', true]
    ],
    'Nombor dan pautan dalam mesej penipu membawa anda terus kepada penipu. Sumber yang boleh dipercayai ialah yang anda cari sendiri, seperti nombor di belakang kad.',
    'The number and link in a scam message lead straight to the scammer. A trustworthy source is one you find yourself, such as the number on the back of your card.'
  )
];

/* ====================== HARD (beyond the slides) ====================== */
const hard = [
  make('h1', 'hard', 'domain_trick',
    'Baca Pautan dengan Teliti', 'Read the Link Carefully',
    'Seorang jiran berkata: "Pautan ini selamat sebab ada gov.my." Pautannya ialah hasil.gov.my.semak-bantuan.top/str. Adakah dia betul?',
    'A neighbour says: "This link is safe because it has gov.my in it." The link is hasil.gov.my.semak-bantuan.top/str. Is she right?',
    [
      ['Betul, kerana perkataan gov.my terdapat dalam pautan itu', 'Yes, because gov.my appears in the link'],
      ['Betul, kerana pautan bermula dengan nama agensi kerajaan, iaitu hasil', 'Yes, because the link starts with a government agency name, hasil'],
      ['Salah, kerana laman sebenar ialah semak-bantuan.top sebelum tanda /', 'No, because the real site is semak-bantuan.top before the /', true],
      ['Salah, kerana pautan tidak dibenarkan mengandungi perkataan str', 'No, because a link is not allowed to contain the word str']
    ],
    'Laman sebenar ialah nama di hujung bahagian sebelum tanda / yang pertama, iaitu semak-bantuan.top. Perkataan hasil.gov.my hanyalah hiasan untuk mengelirukan anda.',
    'The real site is the name at the end of the part before the first /, which is semak-bantuan.top. The words hasil.gov.my are only decoration to confuse you.'
  ),

  make('h2', 'hard', 'family_codeword',
    'Lindungi Keluarga daripada Klon Suara', 'Protect Family from Voice Clones',
    'Anda bimbang suara ahli keluarga anda boleh diklon daripada video di media sosial. Langkah pencegahan manakah paling berkesan untuk keluarga anda?',
    'You worry that your relatives\' voices could be cloned from social media videos. Which precaution works best for your family?',
    [
      ['Percaya panggilan jika pemanggil tahu nama penuh dan alamat anda', 'Trust the call if the caller knows your full name and address'],
      ['Minta pemanggil menghantar rakaman suara baharu melalui WhatsApp', 'Ask the caller to send a fresh voice note on WhatsApp'],
      ['Muat naik hanya video pendek kerana klip panjang sahaja boleh diklon', 'Only post short videos because only long clips can be cloned'],
      ['Tetapkan satu perkataan rahsia keluarga dan minta ia dalam panggilan cemas', 'Agree a family secret word and ask for it in an emergency call', true]
    ],
    'Penjenayah boleh meniru suara dan mencari nama serta butiran peribadi anda dalam talian, jadi semua itu bukan bukti. Perkataan rahsia yang hanya keluarga tahu tidak boleh didapati daripada media sosial.',
    'Criminals can copy a voice and find your name and personal details online, so none of that is proof. A secret word only the family knows cannot be found on social media.'
  ),

  make('h3', 'hard', 'semak_mule',
    'Beli-Belah Dalam Talian', 'Online Buying',
    'Anda mahu membeli telefon terpakai di Facebook dan penjual meminta bayaran penuh ke akaun bank terlebih dahulu. Apakah cara semakan paling berkesan sebelum membayar?',
    'You want to buy a second-hand phone on Facebook and the seller asks for full payment to a bank account first. What is the most effective check before paying?',
    [
      ['Lihat jumlah like dan komen positif pada profil penjual', 'Look at the number of likes and positive comments on the seller\'s profile'],
      ['Minta penjual menghantar gambar kad pengenalannya', 'Ask the seller to send a photo of their ID card'],
      ['Semak akaun dan telefon penjual pada portal Semak Mule PDRM', 'Check the seller\'s account and phone on the PDRM Semak Mule portal', true],
      ['Bayar deposit kecil dahulu untuk menguji sama ada ia sah', 'Pay a small deposit first to test whether it is genuine']
    ],
    'Gambar kad pengenalan, ulasan dan akaun yang nampak aktif mudah dipalsukan atau dibeli. Portal Semak Mule PDRM menunjukkan sama ada nombor akaun atau telefon pernah dilaporkan dalam kes penipuan. Ketiadaan rekod bukan jaminan, tetapi kehadiran rekod ialah amaran jelas.',
    'ID photos, reviews and active-looking accounts are easy to fake or buy. The PDRM Semak Mule portal shows whether an account or phone number has been reported in scam cases. No record is not a guarantee, but a record is a clear warning.'
  ),

  make('h4', 'hard', 'investment_deepfake',
    'Pelaburan & Deepfake', 'Investment & Deepfake',
    'Anda menonton video seorang tokoh korporat terkenal mengesyorkan pelaburan "untung 5% seminggu, dijamin". Wajah dan suaranya nampak sama. Apakah penilaian yang paling tepat?',
    'You watch a video of a famous business figure recommending an investment that pays "5% a week, guaranteed". The face and voice look identical. What is the most accurate assessment?',
    [
      ['Sah, kerana wajah dan suara yang sama tidak mungkin dipalsukan oleh sesiapa', 'Genuine, because an identical face and voice cannot be faked by anyone'],
      ['Sah, jika video itu mempunyai banyak tontonan dan komen yang positif', 'Genuine, if the video has many views and lots of positive comments'],
      ['Tidak boleh dipercayai; untung dijamin ialah amaran dan video boleh dipalsukan', 'Not trustworthy; guaranteed profit is a red flag and videos can be faked', true],
      ['Selamat, selagi anda hanya melabur jumlah yang kecil pada permulaan', 'Safe, as long as you only invest a small amount at the very start']
    ],
    'Tiada pelaburan sah yang menjamin keuntungan tinggi. AI boleh meniru wajah dan suara tokoh terkenal untuk menyokong pelaburan palsu. Semak syarikat itu pada senarai amaran pengawal selia seperti Suruhanjaya Sekuriti dan Bank Negara.',
    'No legitimate investment guarantees high returns. AI can copy a famous person\'s face and voice to endorse fake schemes. Check the company against regulators\' alert lists, such as those of the Securities Commission and Bank Negara.'
  ),

  make('h5', 'hard', 'love_scam',
    'Penipuan Cinta', 'Romance Scam',
    'Seorang "jurutera di luar negara" yang anda kenali dua bulan dalam talian tidak pernah mahu berbual video. Dia kini meminta RM3,000 untuk "tiket pulang" dan berjanji akan membayarnya semula. Apakah tindakan terbaik?',
    'An "engineer overseas" you have known online for two months never agrees to a video chat. He now asks for RM3,000 for a "ticket home" and promises to pay you back. What is the best action?',
    [
      ['Hantar sebahagian wang dahulu sebagai tanda kepercayaan', 'Send part of the money first as a sign of your trust in him'],
      ['Minta dia menghantar gambar baharu untuk membuktikan identitinya', 'Ask him to send a new photo to prove his identity'],
      ['Pinjamkan wang jika dia menghantar surat perjanjian secara digital', 'Lend the money if he sends a digital agreement letter'],
      ['Jangan hantar wang dan bincang dengan keluarga atau rakan yang dipercayai', 'Send nothing and talk it over with someone you trust', true]
    ],
    'Orang yang sentiasa mengelak video tetapi meminta wang ialah corak penipuan cinta. Gambar dan dokumen mudah dipalsukan. Berbincang dengan orang yang dipercayai membantu anda berfikir tanpa tekanan emosi.',
    'Someone who always avoids video but asks for money fits the romance-scam pattern. Photos and documents are easy to fake. Talking to someone you trust helps you think without emotional pressure.'
  ),

  make('h6', 'hard', 'task_scam',
    'Tawaran Kerja Sambilan', 'Part-time Job Offer',
    'Anda diberi kerja sambilan menyukai video dan dibayar RM10 setiap tugasan. Dua tugasan pertama dibayar sebenar. Kemudian "penyelia" berkata anda perlu mendeposit RM500 untuk membuka tugasan bonus yang akan dipulangkan bersama komisen. Apakah yang sedang berlaku?',
    'You are offered a part-time job liking videos at RM10 per task. The first two tasks are really paid. Then a "supervisor" says you must deposit RM500 to unlock bonus tasks, refunded with commission. What is going on?',
    [
      ['Prosedur biasa syarikat yang meminta jaminan daripada pekerja baharu', 'A normal company procedure that asks new staff for a guarantee'],
      ['Peluang yang sah kerana dua bayaran pertama sudah diterima', 'A genuine opportunity because the first two payments were received'],
      ['Penipuan tugasan; bayaran awal ialah umpan supaya anda mendeposit wang', 'A task scam; the early payments are bait so you will deposit money', true],
      ['Kesilapan sistem yang selesai selepas anda mendeposit sekali', 'A system error that is fixed once you deposit one time']
    ],
    'Bayaran kecil di awal membina kepercayaan. Apabila jumlah deposit sudah besar, wang anda tidak akan dipulangkan. Pekerjaan sebenar tidak meminta pekerja membayar untuk bekerja.',
    'Small early payments build trust. Once the deposit is large, your money is never returned. A real job does not ask the worker to pay in order to work.'
  ),

  make('h7', 'hard', 'qr_sticker',
    'Kod QR', 'QR Code',
    'Di sebuah kedai, anda mengimbas kod QR pada pelekat di meja untuk melihat menu. Laman yang terbuka meminta anda memasang aplikasi dan memasukkan log masuk bank. Apakah penilaian yang betul?',
    'At a cafe you scan the QR sticker on the table to see the menu. The page that opens asks you to install an app and enter your bank login. What is the correct assessment?',
    [
      ['Normal kerana kebanyakan kedai kini memerlukan aplikasi untuk menu', 'Normal because most cafes now need an app for the menu'],
      ['Mencurigakan; QR boleh ditampal palsu, jadi berhenti dan tanya kakitangan', 'Suspicious; QR stickers can be faked, so ask the staff', true],
      ['Selamat kerana kod QR tidak mampu membawa sebarang ancaman', 'Safe because a QR code cannot carry any threat'],
      ['Selamat selagi laman itu memaparkan logo bank yang betul', 'Safe as long as the page shows the correct bank logo']
    ],
    'Kod QR hanyalah pautan dalam bentuk gambar. Penipu menampal pelekat palsu di atas yang asal supaya anda ke laman palsu. Menu tidak pernah memerlukan log masuk bank.',
    'A QR code is just a link in picture form. Scammers stick fake codes over the real ones so you land on a fake site. A menu never needs your bank login.'
  ),

  make('h8', 'hard', 'layered_call',
    'Panggilan Berlapis', 'Layered Calls',
    'Pemanggil pertama mengaku dari syarikat kurier dan berkata ada bungkusan mencurigakan atas nama anda. Dia "memindahkan" panggilan kepada seorang "inspektor polis" yang menyuruh anda kekal dalam talian dan tidak memberitahu sesiapa. Mengapakah penipu menggunakan dua penelefon?',
    'The first caller claims to be from a courier firm and says a suspicious parcel is in your name. He "transfers" you to a "police inspector" who tells you to stay on the line and tell no one. Why do scammers use two callers?',
    [
      ['Kerana seorang penelefon tidak mampu mengendalikan kes yang rumit seperti ini', 'Because one caller alone cannot handle a complicated case like this'],
      ['Supaya panggilan itu dapat dikesan oleh pihak polis dengan lebih mudah', 'So that the police are able to trace the call a lot more easily'],
      ['Kerana prosedur sebenar PDRM memerlukan dua pegawai bagi setiap kes', 'Because real PDRM procedure needs two officers for every case'],
      ['Untuk menambah kredibiliti dan mengasingkan anda daripada orang lain', 'To add credibility and isolate you from people who could warn you', true]
    ],
    'Pemindahan kepada "pegawai" menambah kepercayaan, manakala arahan jangan beritahu sesiapa memutuskan anda daripada keluarga atau rakan yang mungkin menyedari ia penipuan. Arahan merahsiakan ialah amaran besar.',
    'Being transferred to an "officer" adds trust, while the order to tell no one cuts you off from family or friends who might spot the scam. An order to keep it secret is a major warning sign.'
  ),

  make('h9', 'hard', 'wrong_otp',
    'OTP Yang Tidak Diminta', 'Unrequested OTP',
    'Telefon anda menerima SMS kod OTP yang tidak anda minta. Seminit kemudian seorang yang sopan menelefon: "Maaf, saya tersilap taip nombor, boleh bacakan kod itu?" Apakah tindakan yang betul?',
    'Your phone receives an OTP SMS you did not request. A minute later a polite person calls: "Sorry, I typed the wrong number, could you read out that code?" What is the right action?',
    [
      ['Bacakan kod kerana ia kesilapan kecil dan anda membantu orang lain', 'Read it out because it is a small mistake and you are helping someone'],
      ['Bacakan hanya empat digit pertama kod itu sahaja', 'Read out only the first four digits of the code to them'],
      ['Minta pemanggil menghantar gambar kad pengenalannya dahulu', 'Ask the caller to send a photo of their ID card first'],
      ['Jangan kongsi kod; seseorang mungkin cuba log masuk ke akaun anda', 'Do not share it; someone may be trying to log in to your account', true]
    ],
    'OTP dihantar kerana ada yang cuba log masuk atau membuat transaksi menggunakan nombor anda. Penipu berlakon tersalah nombor untuk mendapatkannya. Jangan kongsi walaupun sebahagian.',
    'An OTP is sent because someone is trying to log in or transact using your number. Scammers act out a wrong-number story to get it. Never share it, not even part of it.'
  ),

  make('h10', 'hard', 'app_permissions',
    'Kebenaran Aplikasi', 'App Permissions',
    'Anda memasang aplikasi kertas dinding percuma yang meminta kebenaran membaca SMS dan "Accessibility" (mengawal skrin). Apakah penilaian terbaik?',
    'You install a free wallpaper app that asks for permission to read SMS and "Accessibility" (control the screen). What is the best assessment?',
    [
      ['Biasa sahaja kerana aplikasi percuma memerlukan kebenaran untuk iklan', 'Normal because free apps always need these permissions to show ads'],
      ['Tolak dan nyahpasang kerana kebenaran itu tiada kaitan dengan kertas dinding', 'Deny and uninstall since the permissions do not fit a wallpaper app', true],
      ['Benarkan kerana aplikasi dalam kedai aplikasi pasti selamat', 'Allow it because any app in an app store is surely safe'],
      ['Benarkan sekali sahaja dan tolak pada permintaan berikutnya', 'Allow it once only and deny the next requests']
    ],
    'Sesebuah aplikasi hanya patut meminta kebenaran yang sepadan dengan fungsinya. Kebenaran SMS dan Accessibility membolehkan pembacaan OTP dan kawalan skrin. Aplikasi dalam kedai rasmi pun tetap perlu disemak.',
    'An app should only ask for permissions that match its purpose. SMS and Accessibility permissions allow OTP reading and screen control. Even apps from an official store still need checking.'
  ),

  make('h11', 'hard', 'boss_video_call',
    'Panggilan Video Syarikat', 'Company Video Call',
    'Seorang pekerja kewangan menyertai panggilan video dengan "ketua pegawai eksekutif" dan beberapa "rakan sekerja". Wajah dan suara semuanya kelihatan betul. Mereka mengarahkan pindahan dana segera. Apakah langkah paling selamat?',
    'A finance employee joins a video call with the "CEO" and several "colleagues". All faces and voices look right. They order an urgent fund transfer. What is the safest step?',
    [
      ['Teruskan kerana ramai peserta menyertai panggilan itu', 'Proceed because many participants are on the call'],
      ['Pindahkan separuh dahulu dan baki selepas mesyuarat tamat', 'Transfer half first and the rest after the meeting ends'],
      ['Sahkan arahan melalui saluran berasingan atau prosedur kelulusan syarikat', 'Confirm the order through a separate channel or approval process', true],
      ['Minta mereka mengaktifkan kamera sekali lagi untuk memastikan wajah sama', 'Ask them to switch their cameras on again to check the faces match']
    ],
    'Semua peserta panggilan video boleh dipalsukan dengan AI, dan kes sebenar telah menyebabkan kerugian berjuta-juta. Arahan wang mesti disahkan melalui saluran berasingan dan prosedur kelulusan yang sah.',
    'Every participant on a video call can be faked with AI, and real cases have caused multi-million losses. Money orders must be confirmed through a separate channel and a proper approval process.'
  ),

  make('h12', 'hard', 'credentials_entered',
    'Sudah Masukkan Kata Laluan', 'Already Entered Credentials',
    'Anda baru sedar telah memasukkan nama pengguna dan kata laluan perbankan internet di laman palsu, tetapi belum ada wang berpindah. Apakah tindakan paling tepat sekarang?',
    'You just realised you entered your internet banking username and password on a fake site, but no money has moved yet. What is the most appropriate action now?',
    [
      ['Tukar kata laluan sahaja dan tunggu sehingga ada kesan pada akaun anda', 'Only change the password and wait until something happens to the account'],
      ['Hubungi bank segera untuk menyekat akses, kemudian tukar kata laluan', 'Contact the bank at once to block access, then change the password', true],
      ['Tunggu mesej amaran daripada bank sebelum berbuat apa-apa', 'Wait for a warning message from the bank before doing anything'],
      ['Padam sejarah pelayar dan anggap masalah telah selesai', 'Clear the browser history and consider the problem solved']
    ],
    'Penipu boleh memindahkan wang dalam beberapa minit selepas mendapat maklumat log masuk. Menghubungi bank dan NSRC dengan segera membolehkan akses disekat sebelum kerugian berlaku.',
    'Scammers can move money within minutes of getting login details. Contacting the bank and the NSRC right away lets access be blocked before any loss happens.'
  ),

  make('h13', 'hard', 'genuine_message',
    'Mesej Yang Mana Sah', 'Which Message Is Genuine',
    'Antara empat mesej ini, yang manakah paling berkemungkinan sah?',
    'Of these four messages, which is the most likely to be genuine?',
    [
      ['"Akaun anda ditangguhkan. Sahkan butiran dalam masa 1 jam di pautan ini."', '"Your account is suspended. Verify your details within 1 hour at this link."'],
      ['"Tahniah, anda menang RM5,000. Bayar cukai RM150 untuk menuntut hadiah anda."', '"Congratulations, you won RM5,000. Pay RM150 tax to claim your prize."'],
      ['"Transaksi RM250 pada kad anda. Jika bukan anda, semak dalam aplikasi bank."', '"RM250 charged to your card. If not you, check in your bank app."', true],
      ['"Bungkusan anda tertahan di kastam. Pasang aplikasi ini untuk menjejaknya."', '"Your parcel is held at customs. Install this app to track it."']
    ],
    'Mesej yang sah biasanya memberi maklumat tanpa mendesak, tanpa pautan dan tanpa meminta wang atau butiran. Anda disuruh menyemak melalui aplikasi yang anda sendiri buka. Tiga yang lain menggunakan desakan, bayaran dahulu atau fail pemasangan.',
    'A genuine message usually informs without pressure, without a link and without asking for money or details. You are told to check through an app you open yourself. The other three use pressure, upfront payment or an installation file.'
  ),

  make('h14', 'hard', 'cod_scam',
    'Bungkusan Tidak Dipesan', 'Unordered Parcel',
    'Seorang kurier tiba dengan bungkusan "bayar semasa terima" bernilai RM89 atas nama anda. Anda tidak ingat membuat sebarang pesanan. Apakah tindakan yang betul?',
    'A courier arrives with a "cash on delivery" parcel worth RM89 in your name. You do not remember ordering anything. What is the right action?',
    [
      ['Bayar dahulu dan tuntut balik wang jika bungkusan itu ternyata salah', 'Pay first and claim a refund if the parcel turns out to be wrong'],
      ['Tekan pautan pada slip untuk menyemak butiran pesanan', 'Tap the link on the slip to check the order details'],
      ['Tolak bungkusan dan tanya keluarga dahulu sama ada mereka memesan', 'Refuse the parcel and ask your family first whether they ordered it', true],
      ['Bayar kerana jumlahnya kecil dan mungkin ia daripada ahli keluarga', 'Pay because the amount is small and it may be from a family member']
    ],
    'Penipuan ini menghantar barang murah yang tidak dipesan dan bergantung pada rasa serba salah untuk menolak. Bayaran selalunya sukar dituntut balik. Semak dengan keluarga dahulu sebelum membayar.',
    'This scam delivers cheap goods nobody ordered and relies on your discomfort at refusing. Payments are often hard to get back. Check with family before paying.'
  ),

  make('h15', 'hard', 'sim_swap',
    'Isyarat Hilang Tiba-tiba', 'Sudden Loss of Signal',
    'Telefon anda tiba-tiba kehilangan isyarat (No Service) di kawasan yang biasanya ada liputan. Kemudian rakan memberitahu mereka menerima mesej meminta wang daripada nombor anda. Apakah langkah paling mendesak?',
    'Your phone suddenly shows No Service in an area that normally has coverage. Then friends tell you they received money requests from your number. What is the most urgent step?',
    [
      ['Tunggu beberapa jam kerana ia pasti gangguan rangkaian biasa', 'Wait a few hours because it must be a normal network outage'],
      ['Hidupkan semula telefon beberapa kali sehingga isyarat kembali', 'Restart the phone a few times until the signal returns'],
      ['Siarkan amaran di media sosial sahaja dan tunggu isyarat kembali', 'Only post a warning on social media and wait for the signal to return'],
      ['Gunakan telefon lain untuk segera hubungi telco dan bank anda', 'Use another phone to contact your telco and your bank at once', true]
    ],
    'Kehilangan isyarat secara tiba-tiba diikuti aktiviti pelik boleh bermakna kad SIM anda telah dialihkan (SIM swap) supaya penipu menerima OTP anda. Hubungi telco dan bank dengan segera untuk menyekat nombor dan akaun.',
    'Sudden signal loss followed by strange activity can mean your SIM has been moved (a SIM swap) so scammers receive your OTPs. Contact your telco and bank immediately to block the number and accounts.'
  ),

  make('h16', 'hard', 'small_fee',
    'Caj Kecil, Niat Besar', 'Small Fee, Big Aim',
    'Mesej bungkusan hanya meminta bayaran RM2.50 sebagai "caj pelepasan". Mengapakah penipu sengaja menetapkan jumlah yang sangat kecil?',
    'A parcel message only asks for RM2.50 as a "release fee". Why do scammers deliberately set such a tiny amount?',
    [
      ['Kerana kos sebenar pengendalian bungkusan memang sebanyak itu', 'Because that is the real cost of handling a parcel'],
      ['Supaya anda tidak curiga dan memasukkan butiran kad di laman palsu', 'So you do not doubt it and enter card details on a fake page', true],
      ['Supaya bank tidak dapat mengesan transaksi yang terlalu kecil', 'So the bank cannot detect a transaction that small'],
      ['Kerana jumlah kecil menunjukkan syarikat itu benar-benar wujud', 'Because a small amount shows the company really exists']
    ],
    'Jumlah kecil tidak menimbulkan kebimbangan, tetapi penipu sebenarnya mahukan nombor kad, kata laluan atau OTP anda yang boleh digunakan untuk mengosongkan akaun.',
    'A small amount raises no alarm, but what scammers really want is your card number, password or OTP, which can be used to empty your account.'
  )
];

export const EASY_PER_QUIZ = 10;
export const HARD_PER_QUIZ = 8;

export const quizQuestions = [...easy, ...hard];
