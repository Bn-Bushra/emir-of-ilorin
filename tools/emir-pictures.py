#!/usr/bin/env python3
"""Turn original pictures into web sizes and record who posted each one.

  python3 tools/emir-pictures.py <folder of originals> <folder of chiefs' portraits>

Writes public/media/photos/<key>-<width>.webp and updates src/photos.json.
Pictures are never enlarged. To add one: put the original in the folder,
add a row to E below, and run this again.
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageChops, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT, DB = ROOT / "public/media/photos", ROOT / "src/photos.json"
CWEBP = "/opt/homebrew/bin/cwebp"
RN, LD, PR, UI = "Royal News", "Leadership", "PRNigeria", "University of Ilorin"
X1 = "https://royalnews.com.ng/4-most-amazing-pictures-of-emir-of-ilorin/"
KA = "https://royalnews.com.ng/photo-news-emir-sulu-gambari-chief-of-staff-prof-gambari-meet-in-kano-for-condolences/"
KB = "https://royalnews.com.ng/emir-sulu-gambari-departs-ilorin-to-pay-late-princess-maryam-ado-bayero-last-respect/"
CI = "https://x.com/justeventsonlin/status/2075650408991604755"
BA = "https://x.com/followKWSG/status/1802761218551136475"
MA = "https://www.ilorin.info/fullnews.php?id=11129"

# number: (group, poster, posted, link, caption, alt text)
# group: portrait, people (receiving and meeting), faith, travel
E = {
 1: ("portrait", RN, "2021-05-14", X1, "As a barrister, 1967", "Black and white portrait of the young Ibrahim Sulu-Gambari in a barrister's wig and gown"),
 2: ("portrait", RN, "2021-05-14", X1, "As a graduate, 1966", "Black and white portrait of the young Ibrahim Sulu-Gambari in a graduate's cap and gown"),
 3: ("portrait", RN, "2021-05-14", X1, "As a judge", "Ibrahim Sulu-Gambari in a judge's full-bottomed wig and red robes"),
 4: ("people", "@RealMallamSaliu on X", "2025-04-22", "https://x.com/RealMallamSaliu/status/1914633612017766604", "On the throne, taking the hand of Senator Saliu Mustapha, the Turaki", "The Emir on a gilded throne in a blue and gold robe, holding the hand of a kneeling man"),
 5: ("people", "@RealAARahman on X", "2024-11-11", "https://x.com/RealAARahman/status/1856057194761928916", "Governor AbdulRazaq at the palace on the 29th anniversary", "The Governor of Kwara State bows to the Emir, who sits on his throne in turquoise"),
 6: ("portrait", RN, "2026-10-01", "https://royalnews.com.ng/ilorin-emir-urges-nigerians-to-uphold-unity-at-66/", "With his silver staff", "The Emir speaks into a microphone, holding a silver staff and wearing yellow brocade"),
 7: ("portrait", "Voice of Nigeria", "2026-11-12", "https://von.gov.ng/president-tinubu-hails-emir-of-ilorins-31-year-peaceful-reign/", "A raised hand", "The Emir in a white turban raises his right hand"),
 8: ("portrait", LD, "2026-04-23", "https://leadership.ng/abdulrazaq-rejoices-with-emir-of-ilorin86/", "Published for his 86th birthday", "Close portrait of the Emir in a white turban outdoors"),
 9: ("portrait", UI, "2025-11-10", "https://www.unilorin.edu.ng/egbewole-greets-emir-on-30th-coronation-anniversary/", "Published by the University of Ilorin for his 30th anniversary", "Portrait of the Emir in a turban"),
 10: ("portrait", UI, "2026-11-16", "https://www.unilorin.edu.ng/egbewole-greets-emir-of-ilorin-on-31st-coronation-anniversary/", "Published by the University of Ilorin for his 31st anniversary", "Portrait of the Emir in a white turban"),
 12: ("portrait", PR, "2020-11-11", "https://prnigeria.com/2020/11/11/gov-speaker-extol-emir-ilorin-25th-anniversary/", "Published for his 25th anniversary", "The Emir at a table, speaking into a microphone"),
 13: ("portrait", "ThisDay", "2026-12-02", "https://www.thisdaylive.com/2026/12/02/ilorin-emir-ex-minister-sagaya-alapansapa-iedpu-extol-late-ambassador-gobirs-legacies/", "Speaking at an event", "Close view of the Emir in a white turban in front of a microphone"),
 14: ("portrait", "Daily Trust", "2024-06-14", "https://dailytrust.com/youre-worthy-ambassadors-emir-tells-kwara-lawmakers/", "Seated among red cushions", "The Emir in yellow brocade, one hand resting on a leather fan"),
 16: ("people", "@bukolasaraki on X", "2025-04-12", "https://x.com/bukolasaraki/status/1911053263534690381", "Former Governor Bukola Saraki at the palace, April 2025", "Bukola Saraki with the Emir at the palace"),
 17: ("people", "@bukolasaraki on X", "2025-04-22", "https://x.com/bukolasaraki/status/1914581551163101651", "With Bukola Saraki, posted for his 85th birthday", "The Emir and Bukola Saraki together"),
 18: ("people", "@bukolasaraki on X", "2025-11-11", "https://x.com/bukolasaraki/status/1988138308501643422", "With Bukola Saraki, posted for his 30th anniversary", "The Emir and Bukola Saraki together"),
 19: ("people", UI, "2025-12-01", "https://www.unilorin.edu.ng/50th-anniversary-emir-of-ilorin-praises-unilorins-quiet-achievements/", "The University of Ilorin at 50", "The Emir with a gift marking the university's fiftieth anniversary"),
 20: ("people", PR, "2026-09-08", "https://prnigeria.com/2026/09/08/emir-ilorin-hails-fellows/", "Receiving a book from a PRNigeria visitor", "The Emir receives a book from a visitor at the palace"),
 21: ("people", PR, "2026-09-08", "https://prnigeria.com/2026/09/08/emir-ilorin-hails-fellows/", "With the PRNigeria fellows", "The Emir seated with a group of young journalists"),
 22: ("people", PR, "2018-04-09", "https://prnigeria.com/2018/04/09/2019-emirs-banker-kwara-race/", "On a visit to a banker's home, 2018", "The Emir on a cream sofa with his hosts seated beside him"),
 23: ("people", "Daily Trust", "2024-08-29", "https://dailytrust.com/emir-names-kwara-gov-sardaunan-ilorin/", "With Governor AbdulRazaq, published when he was named Sardauna", "The Governor bends to take the Emir's hands at the palace"),
 24: ("people", LD, "2025-11-27", "https://leadership.ng/emir-wants-university-of-ilorin-renamed-after-sheikh-alimi-varsity-inaugurates-space-research-centre/", "The University of Ilorin delegation at the palace", "A large delegation sits before the Emir in the palace reception room"),
 25: ("people", "Emirate Radio", "2025-06-17", "https://www.emirateradio.ng/2025/06/17/governor-abdulrazaq-pays-homage-to-emir-after-hajj/", "Governor AbdulRazaq at the palace after Hajj, June 2025", "The Governor bends with a raised fist to greet the seated Emir"),
 26: ("people", LD, "2026-09-22", "https://leadership.ng/abdulrazaq-family-associates-thank-emir-over-sardauna-title/", "The AbdulRazaq family says thank you for the Sardauna title", "Members of the AbdulRazaq family with the Emir at the palace"),
 28: ("people", LD, "2026-07-09", "https://leadership.ng/my-blessings-are-with-candidates-backed-by-gov-abdulrazaq-says-emir-of-ilorin/", "At the palace with a visitor, July 2026", "The Emir in blue and gold with a smiling visitor seated beside him"),
 29: ("people", LD, "2025-09-03", "https://leadership.ng/emir-of-ilorin-tasks-aat-varsity-on-innovation/", "Visitors from AAT University", "Visitors present a framed certificate to the Emir"),
 30: ("faith", LD, "2025-09-11", "https://leadership.ng/at-special-prayer-ilorin-emir-islamic-scholars-hail-abdulrazaqs-strides-at-making-kwara-safe/", "Special prayers at the palace", "Scholars and chiefs fill the palace hall, the Emir seated at the far end"),
 31: ("people", RN, "2026-09-25", "https://royalnews.com.ng/emir-sulu-gambari-greets-turaki-of-ilorin-at-54/", "With the Turaki of Ilorin, Senator Saliu Mustapha", "The Emir and the Turaki sit together, smiling"),
 32: ("people", RN, "2021-08-17", "https://royalnews.com.ng/emir-sulu-gambari-receives-2021-annual-durbar-report/", "Receiving the 2021 Durbar report", "The Emir receives a report from the Durbar committee"),
 33: ("people", RN, "2021-06-21", "https://royalnews.com.ng/just-in-emir-of-ilorin-prays-for-new-olupo-ajasse-ipo/", "Praying for the new Olupo of Ajasse-Ipo", "The Emir with the new Olupo of Ajasse-Ipo"),
 34: ("people", RN, "2021-06-21", "https://royalnews.com.ng/just-in-emir-of-ilorin-prays-for-new-olupo-ajasse-ipo/", "The Olupo of Ajasse-Ipo at the palace", "The Emir and the new Olupo of Ajasse-Ipo at the palace"),
 35: ("faith", RN, "2021-05-11", "https://royalnews.com.ng/ramadan-fasting-continues-tomorrow-emir-of-ilorin/", "The evening Ramadan was extended, May 2021", "The Emir seated at the palace on the evening of the moon sighting"),
 36: ("faith", RN, "2021-05-11", "https://royalnews.com.ng/ramadan-fasting-continues-tomorrow-emir-of-ilorin/", "Announcing that the fast continues, May 2021", "The Emir with his council on the evening of the moon sighting"),
 38: ("faith", "@justeventsonlin on X", "2026-07-10", CI, "Turbaning of the 13th Chief Imam, 10 July 2026", "The Emir at the turbaning of the new Chief Imam of Ilorin"),
 39: ("faith", "@justeventsonlin on X", "2026-07-10", CI, "The 13th Chief Imam and the Emir", "The Emir with the new Chief Imam of Ilorin at the turbaning"),
 40: ("faith", RN, "2021-05-13", "https://royalnews.com.ng/emir-of-ilorin-speaks-to-muslim-faithful-at-eid-praying-ground/", "At the Eid praying ground, May 2021", "The Emir and his chiefs seated at the Eid praying ground"),
 42: ("portrait", PR, "2025-11-11", "https://prnigeria.com/2025/11/11/anniversary-third-estate-hails/", "Published for his 30th anniversary", "The Emir seated outdoors in patterned lace"),
 43: ("people", "@followKWSG on X", "2024-06-17", BA, "Bareke, the Sallah homage, June 2024", "The Governor speaks at a lectern while the Emir listens from his seat"),
 44: ("people", "@followKWSG on X", "2024-06-17", BA, "Beside the Governor at Bareke, June 2024", "The Emir and Governor AbdulRazaq sit side by side"),
 46: ("people", "Voice of Nigeria", "2026-06-16", "https://von.gov.ng/emir-applauds-organisers-as-ilorin-durbar-draws-international-attention/", "Thanking the Durbar organisers, June 2026", "The Emir listens to a visitor from the Durbar committee"),
 49: ("people", RN, "2021-05-14", "https://royalnews.com.ng/what-emir-of-ilorin-said-during-sallah-homage-to-gov-abdulrazaq/", "Sallah homage at Government House, May 2021", "The Emir and the Governor seated side by side in face masks"),
 50: ("travel", RN, "2021-05-14", "https://royalnews.com.ng/emir-sulu-gambari-departs-for-sallah-homage/", "Leaving the palace for Government House, May 2021", "The Emir in the back of a car, wearing a face mask"),
 53: ("travel", RN, "2021-04-26", KA, "Arriving in Kano, April 2021", "The Emir in navy robes walks from a small aircraft"),
 54: ("travel", RN, "2021-04-26", KA, "On the way to Kano, April 2021", "The Emir walks with a stick through an airport building"),
 55: ("travel", RN, "2021-04-26", KB, "Leaving Ilorin for Kano, April 2021", "The Emir crosses the airport tarmac with his companions"),
 56: ("travel", RN, "2021-04-26", KB, "At the airport, April 2021", "The Emir and his companions under a covered walkway"),
 57: ("people", RN, "2021-04-26", KA, "With Professor Ibrahim Gambari in Kano, April 2021", "The Emir and Professor Ibrahim Gambari clasp hands"),
 58: ("travel", RN, "2021-04-26", KA, "In Kano to pay his respects, April 2021", "The Emir stands beside a car while two men greet him"),
 59: ("people", RN, "2026-10-31", "https://royalnews.com.ng/emir-sulu-gambari-hails-sultan-saad-abubakar-on-20th-coronation-anniversary/", "With the Sultan of Sokoto", "The Emir and the Sultan of Sokoto seated in a reception room"),
 60: ("people", RN, "2021-05-29", "https://royalnews.com.ng/see-letter-emir-of-ilorin-greets-gov-abdulrazaq-on-2yrs-in-office/", "With Governor AbdulRazaq, published May 2021", "The Governor and the Emir talk under a high arcade, both in face masks"),
 61: ("travel", "Ilorin.info", "2014-07-20", MA, "In Morocco for an Islamic conference, July 2014", "The Emir with his entourage in Morocco"),
 62: ("travel", "Ilorin.info", "2014-07-20", MA, "Resting between sessions, Morocco, 2014", "The Emir on a sofa in Morocco"),
 63: ("faith", "Ilorin.info", "2014-07-20", MA, "At prayer in Morocco, 2014", "The Emir at prayer in a Moroccan mosque"),
 64: ("travel", "Ilorin.info", "2014-07-20", MA, "Under a Moroccan arcade, 2014", "The Emir in a Moroccan arcade"),
 65: ("travel", "The Defender", "2023-09-14", "https://thedefenderngr.com/morocco-earthquake-emir-of-ilorin-sends-condolence-message-to-king-mohammed-vi/", "Past the guard of honour at the Royal Palace, Morocco", "The Emir in a blue robe walks past a Moroccan guard of honour"),
 66: ("people", "Emirate Radio", "2025-01-29", "https://www.emirateradio.ng/2025/01/29/tinubus-wife-visits-emir-sulu-gambari-seeks-royal-blessing/", "With the First Lady, Oluremi Tinubu, January 2025", "The Emir, the First Lady of Nigeria and the Governor of Kwara seated on thrones"),
 67: ("portrait", "Nigerian Tribune", "2025-11-11", "https://tribuneonlineng.com/sulu-gambari-hailed-for-reconstructing-ilorin-mosque/", "Published when the Imam Gambari Mosque reopened", "Portrait of the Emir"),
 68: ("portrait", "Premium Times", "2024-11-27", "https://www.premiumtimesng.com/matchesresults/757183-on-29-years-of-emir-sulu-gambaris-impactful-reign-by-roheemat-hammed.html", "Published for 29 years on the throne", "Portrait of the Emir"),
}

ARC = "https://web.archive.org/web/2024id_/https://ilorinemiratedurbar.com/wp-content/uploads/2022/11/"
SQ, RD = (48, 36, 560, 548), (110, 110, 490, 490)
C = {  # file: (key, crop, caption)
 "gambari": ("balogun-gambari", (80, 32, 562, 514), "Alhaji Muhammed Aliyu Adebayo, Balogun Gambari, who died in November 2026"),
 "BALOGUNajikobi": ("balogun-ajikobi", SQ, "Alhaji Isiaka Yusuf, Balogun Ajikobi from 2019 until his death in 2025"),
 "ALANAMU": ("balogun-alanamu", (46, 36, 558, 548), "Dr Usman Abubakar Jos, Balogun Alanamu"),
 "balogunfulani": ("balogun-fulani", (46, 36, 558, 548), "Alhaji Abubakar Sidiq Atiku, Balogun Fulani"),
 "MAGAJIAAREA": ("magaji-aare", (46, 36, 558, 548), "Alhaji Shuaib Aremu Zubair, Magaji Aare"),
 "babaisale": ("baba-isale", SQ, "Alhaji Abdullahi Sidiq, Baba Isale"),
 "magajingari": ("magajin-gari", (46, 36, 558, 548), "Alhaji Muhammed Jamiu Adebayo, Magajin Gari"),
 "GALADIMANGARI": ("galadiman-gari", (46, 36, 558, 548), "Alhaji Umar Adelodun, Galadiman Gari"),
 "chiefimamilorin": ("imam-salih", RD, "Sheikh Muhammad Bashir Salih, 12th Chief Imam, who died in January 2026"),
 "IMAMIMALE": ("imam-imale", (130, 100, 480, 450), "Sheikh Abdullahi Abdulhameed, Imam Imale"),
 "imamgambari": ("imam-gambari", RD, "Sheikh Sulaiman Abdulazeez, Imam Gambari"),
 "ajanasiagba": ("ajanasi-agba", RD, "Sheikh Yusuf Mujtaba Bature, Ajanasi Agba"),
 "alfarabana": ("alfa-rabana", (120, 105, 500, 485), "Sheikh Yahaya Obansola, Alfa Rabana"),
}

# Pictures added later: key: (group, poster, posted, link, caption, alt text[, licence, licence link])
# Run on their own with:  python3 tools/emir-pictures.py --more <folder of key.png files>
M = {'emir-69': ('faith', 'Nigerian Tribune', '2020-08-01', 'https://tribuneonlineng.com/emir-commissions-ilorin-central-mosques-library/', 'Opening the Central Mosque library, August 2020', 'The Emir in a face covering reaches for a ribbon on a door, beside white and gold balloons'),
 'emir-70': ('people', 'PRNigeria', '2023-06-29', 'https://prnigeria.com/2023/06/29/emir-ilorin-emirate-durbar/', 'In his carriage at the Durbar, June 2023', 'The Emir rides in an open carriage under a large yellow umbrella, with crowds filling the street'),
 'emir-72': ('portrait', 'Daily Trust', '2015-11-12', 'https://dailytrust.com/emir-of-ilorin-celebrates-20th-anniversary/', 'Published for his 20th anniversary', 'The Emir in a gold lace turban at his desk'),
 'emir-73': ('portrait', 'PRNigeria', '2024-11-11', 'https://prnigeria.com/2024/11/11/ibrahim-sulu-gambari-reign/', 'Published for his 29th anniversary', 'The Emir in white and gold robes, looking to one side'),
 'emir-74': ('portrait', 'Solacebase', '2025-09-19', 'https://solacebase.com/emir-sulu-gambari-appoints-new-balogun-ajikobi/', 'Published when a new Balogun Ajikobi was named, September 2025', 'The Emir in a white turban and gold robe in front of a red leather fan'),
 'emir-75': ('portrait', 'Factual Naija', '2022-03-16', 'https://www.factualnaija.com/2022/03/emir-of-ilorin-appoints-new-balogun-two.html', 'Published in March 2022', 'The Emir in a face mask on a gilded throne, with Durbar cushions on both sides'),
 'emir-76': ('people', 'Leadership', '2026-09-17', 'https://leadership.ng/ilorin-stands-still-as-shettima-governors-others-grace-turbaning-of-kwara-governor-as-sardauna-of-ilorin/', 'The turbaning of the Sardauna, with Vice President Shettima, September 2026', 'Four pictures of the Emir, the Vice President and guests at the turbaning of the Sardauna'),
 'mosque-2012': ('city', 'Ilorin.info', '2012-12', 'https://www.ilorin.info/fullnews.php?id=3186', 'The rebuilt Central Mosque, as published at its opening', 'The Central Mosque with a gold dome and four minarets'),
 'imam-gambari-mosque': ('city', 'Daily Trust', '2025-11-12', 'https://dailytrust.com/zulum-abdulrazaq-attend-opening-of-217-year-old-renovated-mosque-in-ilorin/', 'The rebuilt Imam Gambari Mosque, November 2025', 'A dark stone mosque with gold domes and two minarets'),
 'imam-gambari-guests': ('guest', 'Daily Trust', '2025-11-12', 'https://dailytrust.com/zulum-abdulrazaq-attend-opening-of-217-year-old-renovated-mosque-in-ilorin/', 'Governors AbdulRazaq and Zulum at the opening of Imam Gambari Mosque', 'Two governors and other dignitaries stand in a row inside the mosque'),
 'sarkin-gobir': ('guest', 'Blueprint', '2025-03-14', 'https://blueprint.ng/the-making-of-10th-sarkin-gobir-ilorin/', 'Published with a report on the 10th Sarkin Gobir', 'A titleholder in a white turban on a decorated horse outside the palace'),
 'shagaya': ('guest', 'ThisDay', '2026-12-04', 'https://www.thisdaylive.com/2026/12/04/tinubu-felicitates-hajia-bola-shagaya-on-turbanning-as-first-sarauniya-of-ilorin/', 'Hajiya Bola Shagaya, first Sarauniya of Ilorin', 'Portrait of Hajiya Bola Shagaya in a gold headtie'),
 'baraje': ('guest', 'Solacebase', '2022-02-18', 'https://solacebase.com/emir-turbans-ex-pdp-chairman-baraje-as-tafida-of-ilorin/', 'Abubakar Kawu Baraje, Tafida of Ilorin', 'Portrait of Abubakar Baraje in a yellow turban'),
 'nagode': ('guest', 'Daily Trust', '2025-01-25', 'https://dailytrust.com/emir-turbans-first-dan-amana-in-ilorin-emirate/', 'Published with the report on the first Dan Amana', 'A titleholder in a black turban and a gold embroidered robe'),
 'olohunoje': ('guest', 'Blueprint', '2024-08-26', 'https://blueprint.ng/emir-of-ilorin-turbans-ajimobi-as-11th-magaji-olohuonje-family-worldwide/', 'The turbaning of the Magaji of the Olohunoje family, August 2024', 'The new Magaji seated among family and guests at the ceremony'),
 'jay-z': ('guest', 'Premium Times', '2026-03-21', 'https://www.premiumtimesng.com/entertainment/music/865681-flashback-when-beyonce-jay-z-shut-down-nigeria-in-iconic-2006-visit.html', 'Jay-Z and Beyoncé in Nigeria, 2006', 'Jay-Z in sunglasses and Beyoncé seated at a table with drinks'),
 'kano-crowd': ('guest', 'Ismail Adebayo, Daily Trust', '2020-08-27', 'https://dailytrust.com/crowds-welcome-emir-of-kano-in-ilorin/', 'The crowd waiting for the Emir of Kano at Ilorin airport, August 2020', 'A large crowd in robes and caps, seen from behind, at the airport'),
 'school-project': ('guest', 'Just Event Online, through PRNigeria', '2019-09-04', 'https://prnigeria.com/2019/09/04/abdulrazaq-commends-emirate-stakeholders/', 'Governor AbdulRazaq opens the Forum’s school classrooms, September 2019', 'The Governor cuts a ribbon with a pupil and members of the Forum'),
 'students-union': ('guest', 'Daily Trust', '2025-07-10', 'https://dailytrust.com/kwara-senator-saliu-mustapha-named-grand-patron-of-ilorin-emirate-students-union/', 'The Students’ Union names Senator Saliu Mustapha grand patron, July 2025', 'A framed portrait is presented to a turbaned guest on a stage'),
 'jonathan': ('guest', 'Amanda Lucidon / White House', '2014-08-05', 'https://commons.wikimedia.org/wiki/File:Goodluck_Jonathan_2014.jpg', 'Goodluck Jonathan, portrait from August 2014', 'Goodluck Jonathan in a black hat, smiling', 'Public domain', ''),
 'buhari': ('guest', 'Bayo Omoboriowo', '2015-05-29', 'https://commons.wikimedia.org/wiki/File:Muhammadu_Buhari,_President_of_the_Federal_Republic_of_Nigeria_(3x4_cropped).jpg', 'Muhammadu Buhari, official portrait, 2015', 'Official portrait of Muhammadu Buhari beside the Nigerian flag', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'sambo': ('guest', 'Elza Fiúza / Agência Brasil', '2013-11-26', 'https://commons.wikimedia.org/wiki/File:Namadi_Sambo.jpg', 'Namadi Sambo, portrait from 2013', 'Namadi Sambo speaking into a microphone', 'CC BY 3.0 br', 'https://creativecommons.org/licenses/by/3.0/br/deed.en'),
 'abdulsalami': ('guest', 'SSGT Karen L. Sanders, USAF', '1998-09-23', 'https://commons.wikimedia.org/wiki/File:Abdulsalami_Abubakar_detail_DF-SC-02-04323.jpg', 'Abdulsalami Abubakar, portrait from 1998', 'Abdulsalami Abubakar in a white robe and cap', 'Public domain', ''),
 'aisha-buhari': ('guest', 'photographer695', '2019-07-26', 'https://commons.wikimedia.org/wiki/File:The_First_Lady_of_Nigeria_Her_Excellency_Aisha_Buhari.jpg', 'Aisha Buhari, portrait from 2019', 'Aisha Buhari in a green patterned dress and headtie', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0'),
 'ahmed': ('guest', 'Wikiregina', '2014-07-20', 'https://commons.wikimedia.org/wiki/File:Abdulfatah_Ahmed_at_PGLS_2.jpg', 'Abdulfatah Ahmed, portrait from 2014', 'Abdulfatah Ahmed seated, reading a programme', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'unizik': ('city', 'MediaMOF', '2021-03-16', 'https://commons.wikimedia.org/wiki/File:Nnamdi_Azikiwe_University_main_gate_Awka.jpg', 'Nnamdi Azikiwe University, Awka', 'The main gate of Nnamdi Azikiwe University', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'buk': ('city', 'Abike25', '2023-08-03', 'https://commons.wikimedia.org/wiki/File:Bayero_University_Kano_New_campus_entrance_gate.jpg', 'Bayero University, Kano', 'The entrance gate of the new campus of Bayero University', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'appeal': ('city', 'King ChristLike', '2024-12-13', 'https://commons.wikimedia.org/wiki/File:Court_of_Appeal,_Lagos_State,_Nigeria.jpg', 'The Court of Appeal, Lagos', 'The white Court of Appeal building in Lagos', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'offa': ('city', 'AYOOLA,B.F', '2023-04-11', 'https://commons.wikimedia.org/wiki/File:Olofa_of_Offa_Palace._Offa,_Kwara_State.jpg', 'The Olofa’s palace, Offa', 'The arcaded front of the palace at Offa', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'kwasu': ('city', 'Iffy kay', '2022-09-26', 'https://commons.wikimedia.org/wiki/File:Kwara_State_University_Entrance.jpg', 'Kwara State University, Malete', 'The entrance gate of Kwara State University', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'alhikmah': ('city', 'Micheal Oluwaseun Fatade', '2022-07-26', 'https://commons.wikimedia.org/wiki/File:ALHIKMAH_UNIVERSITY.jpg', 'Al-Hikmah University, Ilorin', 'A garden and trees at Al-Hikmah University', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'central-mosque': ('city', 'Albakry028', '2021-09-25', 'https://commons.wikimedia.org/wiki/File:Ilorin_Centre_Mosque.jpg', 'Ilorin Central Mosque, 2021', 'The Central Mosque with its gold domes against a blue sky', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
 'district-map': ('city', 'Abass Ademola Olugunna', '2025-11-29', 'https://commons.wikimedia.org/wiki/File:Map_of_districts_in_Ilorin_Emirate.jpg', 'The union’s map of the districts', 'A framed green map naming the districts of the Ilorin Emirate', 'CC0', 'http://creativecommons.org/publicdomain/zero/1.0/deed.en'),
 'four-drums': ('city', 'Abass Ademola Olugunna', '2025-11-29', 'https://commons.wikimedia.org/wiki/File:Tambari_m%E1%BA%B9rin.jpg', 'Four drums for the four Baloguns', 'Four white and green royal drums standing in a round enclosure', 'CC0', 'http://creativecommons.org/publicdomain/zero/1.0/deed.en')}

def trim(im):
    """Cut a plain white frame off, if the poster added one."""
    d = ImageChops.difference(im, Image.new("RGB", im.size, "white")).convert("L").point(lambda v: 255 if v > 24 else 0)
    b = d.getbbox()
    return im.crop(b) if b and (b[2]-b[0]) > im.width*.8 and (b[3]-b[1]) > im.height*.6 else im

def save(im, key, rec, db):
    for old in OUT.glob(f"{key}-*.webp"):
        if re.fullmatch(rf"{re.escape(key)}-\d+\.webp", old.name) and int(old.stem.split("-")[-1]) >= 300: old.unlink()
    widths = [w for w in (700, 1400) if w < im.width * .85] + [min(im.width, 2000)]
    with tempfile.TemporaryDirectory() as t:
        p = Path(t) / "x.png"; im.save(p)
        for w in widths:
            subprocess.run([CWEBP, "-quiet", "-q", "80", "-m", "6", "-resize", str(w), "0", str(p), "-o", str(OUT / f"{key}-{w}.webp")], check=True)
    db[key] = {"w": im.width, "h": im.height, "widths": widths, "license": "Shown with credit, not an open licence", "licenseUrl": "", **rec}

if __name__ == "__main__":
    if sys.argv[1] == "--more":
        db = json.loads(DB.read_text())
        for key, (group, by, date, link, cap, alt, *lic) in M.items():
            rec = dict(artist=by, date=date, source=link, group=group, caption=cap, alt=alt)
            if lic: rec.update(license=lic[0], licenseUrl=lic[1])
            save(Image.open(Path(sys.argv[2]) / f"{key}.png").convert("RGB"), key, rec, db)
        DB.write_text(json.dumps(db, indent=1, ensure_ascii=False))
        sys.exit(f"{len(M)} added, {len(db)} in all")
    src, chiefs = map(Path, sys.argv[1:3])
    db = json.loads(DB.read_text())
    for n, (group, by, date, link, cap, alt) in E.items():
        im = trim(ImageOps.exif_transpose(Image.open(src / str(n))).convert("RGB"))
        save(im, f"emir-{n:02d}", dict(artist=by, date=date, source=link, group=group, caption=cap, alt=alt), db)
    for f, (key, box, cap) in C.items():
        im = Image.open(chiefs / f"{f}.jpg").convert("RGB").crop(box)
        save(im, key, dict(artist="Ilorin Emirate Durbar Committee", date="2022", source=ARC + f + ".jpg", group="chief", caption=cap, alt="Portrait of " + cap), db)
    im = ImageOps.exif_transpose(Image.open(src / "5")).convert("RGB").crop((0, 60, 872, 1292))
    save(im, "hero", {**{k: db["emir-05"][k] for k in ("artist", "date", "source")}, "group": "crop", "caption": "The Emir at the palace, November 2024", "alt": "The Emir of Ilorin seated on an ornate throne in turquoise robes and a white turban"}, db)
    DB.write_text(json.dumps(db, indent=1, ensure_ascii=False))
    print(len(E), "of the Emir,", len(C), "chiefs,", len(db), "in all")
