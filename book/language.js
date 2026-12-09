(() => {
  'use strict';

  const translations = {
    'Your daily park companion': 'رفيقك اليومي في الحديقة',
    'Scrolling view': 'عرض التمرير', 'Edit manager': 'تعديل بيانات المدير', 'Save HTML': 'حفظ HTML',
    'Print': 'طباعة', 'Print / save PDF': 'طباعة / حفظ PDF', 'Download PDF': 'تنزيل PDF',
    'Download HTML': 'تنزيل HTML', 'Edit date & manager': 'تعديل التاريخ والمدير',
    'Afternoon': 'بعد الظهر', 'Good to know': 'معلومات مهمة', 'Evening': 'المساء',
    'SAMPLE PROGRAMME': 'برنامج تجريبي',
    'Suggested events, times, locations, menus and offers for park review.': 'الفعاليات والأوقات والمواقع والقوائم والعروض المقترحة قيد مراجعة الحديقة.',
    'ONE PARK. A WHOLE DAY OF DISCOVERY.': 'حديقة واحدة. يوم كامل من الاكتشاف.',
    'Choose a page': 'اختر صفحة', 'Zoom': 'تكبير', 'Fit page': 'ملاءمة الصفحة',
    'BENGHAZI PARK ◆ BOSCO': 'حديقة بنغازي ◆ بوسكو',
    'THE PARK PATTER · YOUR DAILY PARK COMPANION': 'أخبار الحديقة · رفيقك اليومي في الحديقة',
    'EDITION': 'الإصدار', 'SAMPLE DAY': 'يوم تجريبي', 'SAMPLE DAY · DATE TO BE CONFIRMED': 'يوم تجريبي · التاريخ قيد التأكيد',
    'MAKE ROOM FOR A LITTLE WONDER': 'اترك مساحة لقليل من الدهشة',
    'A whole day': 'يوم كامل', 'of wonder.': 'من المتعة والدهشة.',
    'Follow a keeper’s story. Laugh together. Let a little magic surprise you.': 'تابع قصة أحد القائمين على رعاية الحيوانات، واضحكوا معاً، ودعوا لحظات من السحر تفاجئكم.',
    'From your first hello to the evening farewell, here’s a day of possibilities for the whole family. Choose your favourites, leave time to explore, and make the park your own.': 'من أول تحية إلى وداع المساء، ينتظركم يوم مليء بالخيارات المناسبة للعائلة. اختاروا ما تحبونه، واتركوا وقتاً للاستكشاف، واستمتعوا بالحديقة بطريقتكم.',
    'YOUR PARK, AT A GLANCE · ILLUSTRATION FROM THE SUPPLIED PRESENTATION': 'نظرة سريعة على الحديقة · رسم توضيحي من العرض التقديمي المرفق',
    'TODAY’S HEADLINERS': 'أبرز فعاليات اليوم',
    'DID YOU KNOW ABOUT BENGHAZI PARK?': 'هل تعلم عن حديقة بنغازي؟',
    '36 animals.': '٣٦ حيواناً.', 'Countless personalities.': 'وشخصيات لا تُحصى.',
    'Did you know BOSCO is home to 36 animals from four different continents? Meet the keepers and discover the personalities behind the paws, feathers and scales. Join an animal show or keeper-led feeding session to hear their stories.': 'هل تعلم أن بوسكو موطن لـ٣٦ حيواناً من أربع قارات مختلفة؟ تعرّف على القائمين على رعايتها واكتشف طباعها وقصصها. انضم إلى عرض للحيوانات أو جلسة إطعام بإشراف المختصين للتعرّف على حكاياتها.',
    'THREE WILD MOMENTS TO DISCOVER': 'ثلاث لحظات مميزة لاكتشافها',
    'Keeper-led viewing only. Stay behind barriers. Suggested sessions require Animal Care confirmation.': 'المشاهدة بإشراف المختصين فقط. يرجى البقاء خلف الحواجز. الجلسات المقترحة تتطلب تأكيد فريق رعاية الحيوانات.',
    'Your afternoon': 'بعد الظهر', 'Across the park.': 'في أنحاء الحديقة.',
    'Dining, daily specials & attraction notes.': 'المطاعم، وعروض اليوم، وملاحظات عن الألعاب.',
    'Into the evening': 'أجواء المساء', 'Meet your manager.': 'التقِ بمديرك.',
    'BOSCO TODAY · SAMPLE EDITION': 'بوسكو اليوم · إصدار تجريبي',
    'Suggested programme · times and venues for review': 'برنامج مقترح · الأوقات والمواقع قيد المراجعة',
    'THE DAILY PROGRAMME': 'برنامج اليوم', 'Your afternoon.': 'بعد الظهر.',
    'Pick a highlight, or follow your curiosity. Arrive a few minutes early and ask the team about changes. Children attend activities with an adult.': 'اختر فعالية مميزة أو اتبع فضولك. احضر قبل الموعد بدقائق واسأل الفريق عن أي تغييرات. يجب أن يرافق الأطفال أحد البالغين أثناء الأنشطة.',
    'Kids': 'الأطفال', 'Families': 'العائلات', 'Adults': 'البالغون',
    'Match the coloured title and label to your kind of day.': 'اختر الفعاليات التي تناسب يومك بحسب اللون والعنوان.',
    'A little time between adventures?': 'هل لديك بعض الوقت بين المغامرات؟',
    'Take a refreshment break, explore the Arcade centre, or ask the team to help plan your next stop.': 'استمتع باستراحة منعشة، أو استكشف مركز الألعاب، أو اطلب من الفريق مساعدتك في التخطيط لمحطتك التالية.',
    'Kids · Families · Adults · Suggested audience, not an entry rule': 'الأطفال · العائلات · البالغون · الفئة المقترحة وليست شرطاً للدخول',
    'FOOD, FUN & THE DETAILS THAT HELP': 'الطعام والمرح ومعلومات تساعدك',
    'THE DETAILS THAT MAKE THE DAY': 'تفاصيل تجعل يومك أفضل', 'Good to know.': 'معلومات مهمة.', 'KEEP THIS PAGE HANDY': 'احتفظ بهذه الصفحة بالقرب منك',
    'A pause. A plate. A little more park.': 'استراحة ووجبة ولحظات إضافية في الحديقة.', 'DINING · SAMPLE HOURS': 'المطاعم · أوقات تجريبية',
    'Menus, hours, availability and prices need confirmation. For allergies or dietary requirements, speak directly to the food team before ordering.': 'القوائم والأوقات والتوافر والأسعار بحاجة إلى تأكيد. إذا كانت لديك حساسية أو متطلبات غذائية، فتحدث مباشرةً مع فريق الطعام قبل الطلب.',
    'A taste of today.': 'نكهة اليوم.', 'DAILY PICKS & A PROPOSED OFFER': 'اختيارات يومية وعرض مقترح',
    'Between the shows.': 'بين العروض.', 'ATTRACTION NOTES': 'ملاحظات عن الألعاب والأنشطة',
    'A helping hand': 'نحن هنا لمساعدتك',
    'Ask a uniformed team member when you need directions or assistance. If the answer is unclear, we’ll help connect you to someone who knows.': 'اسأل أحد أفراد الفريق بالزي الرسمي إذا احتجت إلى إرشادات أو مساعدة. وإذا لم تتضح لك الإجابة، سنوصلك بالشخص المناسب.',
    'Little explorers': 'المستكشفون الصغار',
    'Children attend activities with an accompanying adult. Keep your group together and ask the team promptly if you need help finding someone.': 'يجب أن يرافق الأطفال أحد البالغين أثناء الأنشطة. ابقوا مع مجموعتكم، وأبلغوا الفريق فوراً إذا احتجتم إلى المساعدة في العثور على أحد أفرادها.',
    'Plan with confidence': 'خطط بثقة',
    'The timetable does not imply free entry or inclusion. Confirm attraction charges, eligibility and current access with the responsible team.': 'لا يعني إدراج النشاط في الجدول أنه مجاني أو مشمول في تذكرة الدخول. تأكد من الرسوم وشروط المشاركة وإمكانية الدخول الحالية لدى الفريق المسؤول.',
    'Dining hours remain the original examples · check with each outlet': 'أوقات المطاعم أمثلة أولية · يرجى التحقق لدى كل منفذ',
    'Into the evening.': 'أجواء المساء.',
    'A little laughter, a little music, one more adventure. Enjoy the original evening favourites and a few new ideas to carry the day through to 11:00 PM.': 'قليل من الضحك والموسيقى ومغامرة أخيرة. استمتع بفعاليات المساء المعتادة وبعض الأفكار الجديدة حتى الساعة ١١:٠٠ مساءً.',
    'Your audience colour continues into the evening.': 'تستمر ألوان الفئات المناسبة معك في فعاليات المساء.',
    'MEET THE MANAGER OF THE DAY': 'التقِ بمدير اليوم', 'YOUR FEEDBACK. A FRIENDLY HELLO.': 'شاركنا رأيك. ونرحب بلقائك.',
    'PORTRAIT TO BE ADDED': 'ستُضاف الصورة لاحقاً', 'SAY HELLO': 'مرحباً بك',
    'Sample meeting arrangement. Come and share your park story.': 'موعد لقاء تجريبي. تعال وشاركنا تجربتك في الحديقة.',
    'AN INTERESTING FACT ABOUT LUKA': 'معلومة طريفة عن لوكا',
    'Programme concludes at 11:00 PM in this example': 'ينتهي البرنامج في هذا المثال عند الساعة ١١:٠٠ مساءً',
    'Benghazi Park · Powered by AlMawel. Suggested programme and offers for review. Park and manager facts supplied by the owner.': 'حديقة بنغازي · بإدارة الموئل. البرنامج والعروض المقترحة قيد المراجعة. معلومات الحديقة والمدير مقدمة من المالك.',
    'MAKE THIS EDITION YOURS': 'خصص هذا الإصدار', 'Date & manager profile': 'التاريخ وبيانات المدير',
    'Use the same profile format for each featured manager. Add their own interesting fact after the introduction.': 'استخدم التنسيق نفسه لكل مدير يتم تقديمه. أضف معلومة طريفة عنه بعد المقدمة.',
    'Programme date': 'تاريخ البرنامج', 'Name': 'الاسم', 'Role': 'المسمى الوظيفي', 'From': 'من',
    'Short introduction': 'نبذة قصيرة', 'Welcome message': 'رسالة ترحيب', 'Interesting fact': 'معلومة طريفة',
    'Meet from': 'موعد اللقاء من', 'Meet until': 'موعد اللقاء حتى', 'Meeting place': 'مكان اللقاء',
    'Manager photo': 'صورة المدير', 'JPEG, PNG or WebP, up to 4 MB. Your image stays within this edition.': 'JPEG أو PNG أو WebP، حتى ٤ ميغابايت. تبقى الصورة ضمن هذا الإصدار.',
    'Remove portrait': 'إزالة الصورة', 'Apply to the guide': 'تطبيق على الدليل', 'Download edited HTML': 'تنزيل نسخة HTML المعدلة',
    'Opening your daily park companion…': 'جارٍ فتح دليلك اليومي للحديقة…', 'Previous': 'السابق', 'Next page': 'الصفحة التالية',
    'Click Next or drag a page corner · Use ← and → to turn pages': 'اضغط على التالي أو اسحب زاوية الصفحة · استخدم ← و→ للتنقل بين الصفحات',
    'The book could not be opened.': 'تعذر فتح الدليل.', 'Open the scrolling guide': 'افتح الدليل بنمط التمرير', 'read the PDF': 'اقرأ نسخة PDF', 'PDF edition': 'نسخة PDF',
    'BOSCO': 'بوسكو', 'Portrai': 'صورة', 'BOSCO TODAY': 'بوسكو اليوم',
    'Welcome to BOSCO': 'مرحباً بكم في بوسكو', 'Main Plaza Stage · Attraction complex': 'مسرح الساحة الرئيسية · مجمع الألعاب',
    'A cheerful hello and a quick look at the day ahead.': 'تحية ودية ونظرة سريعة على فعاليات اليوم.',
    'Find your fun': 'اكتشف متعتك', 'Welcome point · Main entrance': 'نقطة الاستقبال · المدخل الرئيسي',
    'A short orientation for first-time families. Ask for help planning your visit.': 'تعريف موجز للعائلات التي تزورنا للمرة الأولى. اطلب المساعدة في التخطيط لزيارتك.',
    'Playtime Parade': 'موكب وقت اللعب', 'Kids’ Corner · Playground': 'ركن الأطفال · ساحة اللعب',
    'Movement games and a colourful start for younger Guests. Children attend with an adult.': 'ألعاب حركية وبداية مليئة بالألوان للصغار. يجب أن يرافق الأطفال أحد البالغين.',
    'Birds: feeding time & keeper talk': 'الطيور: وقت الإطعام وحديث مع القائم على رعايتها', 'Bird Area · Zoo': 'منطقة الطيور · حديقة الحيوانات',
    'Watch the keeper-led feed from the designated viewing area and discover a few feathered favourites.': 'شاهد إطعام الطيور بإشراف المختصين من منطقة المشاهدة المحددة وتعرّف على بعض الطيور المميزة.',
    'Garden Games': 'ألعاب الحديقة', 'Garden Green': 'المساحة الخضراء',
    'Easy, family-friendly games with the activities team.': 'ألعاب بسيطة ومناسبة للعائلات مع فريق الأنشطة.',
    'Magic in the Park': 'السحر في الحديقة',
    'A playful family magic set with surprising tricks and willing volunteers.': 'عرض سحري مرح للعائلة، مليء بالحيل المفاجئة ومشاركة المتطوعين.',
    'Make & Take': 'اصنع وخذ معك',
    'A creative activity for little hands. Supplies and spaces are subject to confirmation.': 'نشاط إبداعي للأيدي الصغيرة. المستلزمات والأماكن بحاجة إلى تأكيد.',
    'Monkeys: feeding time & keeper talk': 'القرود: وقت الإطعام وحديث مع القائم على رعايتها', 'Monkey Habitat · Zoo': 'موطن القرود · حديقة الحيوانات',
    'A keeper-led look at mealtime and monkey behaviour. Stay behind the viewing barriers.': 'تعرّف بإشراف المختصين على وقت الطعام وسلوك القرود. يرجى البقاء خلف حواجز المشاهدة.',
    'Beat the Score': 'تحدي تحطيم الرقم', 'Arcade centre · B1': 'مركز الألعاب · الطابق السفلي ١',
    'A friendly arcade challenge. Ask the arcade team about participation and any charges.': 'تحدٍ ودي في مركز الألعاب. اسأل الفريق عن المشاركة وأي رسوم.',
    'The BOSCO Comedy Spot': 'فقرة بوسكو الكوميدية',
    'A light-hearted, family-friendly comedy set for all generations.': 'فقرة كوميدية مرحة ومناسبة لجميع أفراد العائلة.',
    'Little Explorers': 'المستكشفون الصغار',
    'An observation game for curious families. Look closely, leave plants and wildlife undisturbed.': 'لعبة ملاحظة للعائلات الفضولية. تأملوا عن قرب واتركوا النباتات والحيوانات في بيئتها دون إزعاج.',
    'Mini Movers': 'الحركة للصغار', 'A lively dance-and-movement session with the activities team.': 'جلسة حيوية للرقص والحركة مع فريق الأنشطة.',
    'Acoustic Afternoon': 'أمسية موسيقية هادئة بعد الظهر', 'Relax with a gentle live-music set between adventures.': 'استرخِ مع موسيقى حية هادئة بين المغامرات.',
    'Crocodiles: feeding time & keeper talk': 'التماسيح: وقت الإطعام وحديث مع القائم على رعايتها', 'Crocodile Viewing Area · Zoo': 'منطقة مشاهدة التماسيح · حديقة الحيوانات',
    'Observe a keeper-led feeding demonstration from the designated public viewing area.': 'شاهد عرض الإطعام بإشراف المختصين من منطقة المشاهدة العامة المحددة.',
    'Magic, Up Close': 'السحر عن قرب', 'Small tricks, big reactions: an intimate family magic session.': 'حيل صغيرة وردود فعل كبيرة: جلسة سحر عائلية قريبة وممتعة.',
    'The Family Quiz': 'مسابقة العائلة', 'Team up for park-themed questions and a little friendly competition.': 'كوّنوا فريقاً للإجابة عن أسئلة مستوحاة من الحديقة واستمتعوا بمنافسة ودية.',
    'Creative Corner': 'الركن الإبداعي',
    'A second chance to make something colourful together. Adult accompaniment required.': 'فرصة أخرى لصنع شيء ملوّن معاً. يجب مرافقة أحد البالغين.',
    'Lions: feeding time & keeper talk': 'الأسود: وقت الإطعام وحديث مع القائم على رعايتها', 'Lion Viewing Area · Zoo': 'منطقة مشاهدة الأسود · حديقة الحيوانات',
    'Meet the keeper team and observe the scheduled feed from behind the public viewing barrier.': 'تعرّف على فريق الرعاية وشاهد الإطعام المقرر من خلف حاجز المشاهدة العامة.',
    'Laugh a Little': 'لحظات من الضحك', 'Another dose of family-friendly comedy to brighten the afternoon.': 'فقرة كوميدية عائلية أخرى لإضفاء البهجة على فترة بعد الظهر.',
    'Garden Storytime': 'حكاية في الحديقة', 'Gather for a gentle story and a quiet family pause.': 'اجتمعوا للاستماع إلى حكاية لطيفة والاستمتاع باستراحة عائلية هادئة.',
    'The BOSCO Family Challenge': 'تحدي بوسكو العائلي',
    'A team activity at the arcade. Confirm participation conditions and any charges with the team.': 'نشاط جماعي في مركز الألعاب. تأكد من شروط المشاركة وأي رسوم لدى الفريق.',
    'Ask a Keeper': 'اسأل القائم على رعاية الحيوانات', 'Keeper meeting point · Zoo': 'نقطة لقاء فريق رعاية الحيوانات · حديقة الحيوانات',
    'Bring your animal questions for a friendly conversation. This is a Q&A, not an additional feed.': 'أحضر أسئلتك عن الحيوانات لمحادثة ودية. هذه جلسة أسئلة وأجوبة وليست موعد إطعام إضافياً.',
    'Kids on Stage': 'الأطفال على المسرح',
    'An encouraging, playful moment for children to join in with an accompanying adult.': 'لحظة مرحة ومشجعة للأطفال للمشاركة برفقة أحد البالغين.',
    'Laugh & Play': 'الضحك واللعب', 'A lively comedy-and-games set for the whole family.': 'فقرة حيوية تجمع الكوميديا والألعاب للعائلة كلها.',
    'A Garden Pause': 'استراحة في الحديقة',
    'A relaxed guided wander. Ask the activities team about the meeting point and current route.': 'جولة هادئة بإرشاد الفريق. اسأل فريق الأنشطة عن نقطة اللقاء والمسار الحالي.',
    'Mini Disco': 'ديسكو الصغار', 'Favourite dance moves and a feel-good family session.': 'حركات الرقص المفضلة وجلسة عائلية مليئة بالبهجة.',
    'Meet the Manager of the Day': 'التقِ بمدير اليوم',
    'Meet Luka Krtolica, Guest Services Manager, for questions, ideas, or a friendly hello.': 'التقِ بلوكا كرتوليتسا، مدير خدمات الضيوف، لطرح الأسئلة أو الأفكار أو لإلقاء التحية.',
    'Family Music Mix': 'مزيج موسيقي للعائلة', 'An easy-going music set to accompany your evening in the park.': 'موسيقى هادئة ترافق أمسيتكم في الحديقة.',
    'The Evening Magic Show': 'العرض السحري المسائي',
    'Finish the day with a bigger family magic performance and a little wonder.': 'اختتم اليوم بعرض سحري عائلي أكبر وقليل من الدهشة.',
    'One Last Play': 'لعبة أخيرة', 'A final supervised activity session. Children attend with an adult.': 'جلسة أخيرة للأنشطة بإشراف الفريق. يجب أن يرافق الأطفال أحد البالغين.',
    'Music Under the Lights': 'موسيقى تحت الأضواء', 'An easy-going live set for a relaxed family evening.': 'موسيقى حية هادئة لأمسية عائلية مريحة.',
    'Evening Comedy Lounge': 'أمسية كوميدية', 'A relaxed comedy set aimed at adult Guests.': 'فقرة كوميدية هادئة موجهة للضيوف البالغين.',
    'BOSCO After Dark Quiz': 'مسابقة بوسكو المسائية', 'Team up for park trivia and a little friendly competition.': 'كوّن فريقاً لاختبار معلوماتكم عن الحديقة واستمتعوا بمنافسة ودية.',
    'Acoustic Nights': 'ليالي الموسيقى الهادئة', 'A gentle live-music session to round off the night.': 'جلسة موسيقية حية هادئة لاختتام الأمسية.',
    'The Family Finale': 'الختام العائلي', 'A final mix of music, laughter and family fun.': 'مزيج أخير من الموسيقى والضحك والمرح العائلي.',
    'One More Song': 'أغنية أخيرة', 'An uplifting musical pause before the BOSCO farewell.': 'استراحة موسيقية مبهجة قبل وداع بوسكو.',
    'BOSCO Goodnight': 'تصبحون على خير يا بوسكو', 'A warm, musical farewell to round off the evening at 11:00 PM.': 'وداع دافئ وموسيقي يختتم الأمسية في الساعة ١١:٠٠ مساءً.',
    'Food Court': 'ساحة المطاعم', 'A convenient family stop between activities. Sample offer: quick meals, snacks, and drinks.': 'محطة مناسبة للعائلة بين الأنشطة. عرض تجريبي: وجبات سريعة ووجبات خفيفة ومشروبات.',
    'Park Restaurant': 'مطعم الحديقة', 'Make time for a sit-down lunch or early dinner. Ask about menus, availability, and any booking arrangements.': 'استمتع بوجبة غداء أو عشاء مبكر في المطعم. اسأل عن القوائم والتوافر وإمكانية الحجز.',
    'Food Trucks': 'عربات الطعام', 'A choice of easy bites around the park. Vendors and availability may vary; these hours are examples.': 'خيارات متنوعة من الوجبات الخفيفة في أنحاء الحديقة. قد تختلف المنافذ والتوافر؛ الأوقات هنا أمثلة فقط.',
    'Arcade Café': 'مقهى مركز الألعاب', 'A refreshment break alongside indoor play. Ask the café team about the current menu.': 'استراحة لتناول المرطبات بجوار الألعاب الداخلية. اسأل فريق المقهى عن القائمة الحالية.',
    'Arcade centre': 'مركز الألعاب', 'Indoor games and family fun. Check game access, wallet arrangements, and current charges with the team.': 'ألعاب داخلية ومرح للعائلة. استفسر من الفريق عن الدخول وترتيبات المحفظة والرسوم الحالية.',
    'Karting': 'سباق الكارتينغ', 'Safety briefing and the approved protective equipment come first. Confirm current eligibility and session availability.': 'تبدأ التجربة بإرشادات السلامة ومعدات الحماية المعتمدة. تأكد من شروط المشاركة وتوافر الجلسات.',
    'Boats': 'القوارب', 'A different view of the park. Ask the team about current access, operating conditions, and availability.': 'شاهد الحديقة من زاوية مختلفة. اسأل الفريق عن الدخول وظروف التشغيل والتوافر الحالي.',
    'Playground': 'ساحة اللعب', 'Space for family play. Children must be accompanied; follow the posted age and supervision guidance.': 'مساحة للعب العائلي. يجب مرافقة الأطفال والالتزام بإرشادات العمر والإشراف الموضحة في الموقع.',
    'Did you know about Benghazi Park?': 'هل تعلم عن حديقة بنغازي؟',
    '36 animals. Countless personalities.': '٣٦ حيواناً وشخصيات لا تُحصى.',
    'Did you know BOSCO is home to 36 animals from four different continents? Meet the keepers and discover the personalities behind the paws, feathers and scales. Join an animal show or keeper-led feeding session to hear their stories.': 'هل تعلم أن بوسكو موطن لـ٣٦ حيواناً من أربع قارات؟ تعرّف على القائمين على رعايتها واكتشف طباعها وقصصها. انضم إلى عرض للحيوانات أو جلسة إطعام بإشراف المختصين للتعرّف على حكاياتها.',
    'CHEF’S RECOMMENDATION': 'اختيار الشيف', 'Chicken soup & roast chicken': 'شوربة الدجاج والدجاج المشوي',
    'Start with a comforting bowl of chicken soup, followed by golden roast chicken. Ask about today’s sides.': 'ابدأ بطبق دافئ من شوربة الدجاج يتبعه دجاج مشوي شهي. اسأل عن الأطباق الجانبية المتاحة اليوم.',
    'Main Restaurant · Map 8': 'المطعم الرئيسي · الخريطة ٨', 'Sample menu. Ask the food team about availability and allergens.': 'قائمة تجريبية. اسأل فريق الطعام عن التوافر ومسببات الحساسية.',
    'DRINK OF THE DAY': 'مشروب اليوم', 'Virgin Piña Colada': 'بينا كولادا بدون كحول',
    'Pineapple, coconut and a little holiday feeling. A refreshing, alcohol-free favourite.': 'الأناناس وجوز الهند ولمسة من أجواء العطلة. مشروب منعش ومحبوب وخالٍ من الكحول.',
    'Ask the food team where to order': 'اسأل فريق الطعام عن مكان الطلب', 'Sample refreshment. Ingredients, availability and prices to be confirmed.': 'مشروب تجريبي. المكونات والتوافر والأسعار بحاجة إلى تأكيد.',
    'SMASH BURGER · PROPOSED DEAL': 'برغر سماش · عرض مقترح', 'Your second burger, half price': 'برغرك الثاني بنصف السعر',
    'Buy 2 eligible smash burgers and 1 Pepsi in one order; the lower-priced burger is 50% off.': 'اشترِ برغرين سماش مؤهلين وبيبسي واحدة في طلب واحد لتحصل على خصم ٥٠٪ على البرغر الأقل سعراً.',
    'Food Trucks · Map 9 · 12:00–5:00 PM': 'عربات الطعام · الخريطة ٩ · ١٢:٠٠–٥:٠٠ مساءً',
    'One discount per qualifying bundle. Eligible burgers, Pepsi size and prices to be confirmed. While stocks last. No combined offers.': 'خصم واحد لكل مجموعة مؤهلة. أنواع البرغر المؤهلة وحجم البيبسي والأسعار بحاجة إلى تأكيد. العرض حتى نفاد الكمية ولا يجمع مع عروض أخرى.',
    'Guest Services Manager': 'مدير خدمات الضيوف', 'Serbia': 'صربيا',
    'Originally from Serbia, Luka enjoys meeting Guests and helping families make the most of their day. His approach is simple: listen carefully, offer a warm welcome, and find a practical way to help.': 'لوكا من صربيا، ويستمتع بلقاء الضيوف ومساعدة العائلات على قضاء يوم مميز. نهجه بسيط: الإصغاء باهتمام، والترحيب بحرارة، وإيجاد طريقة عملية للمساعدة.',
    'A warm welcome can change the whole day.': 'الترحيب الدافئ قادر على تغيير يومٍ كامل.',
    'Luka has travelled to more than 134 countries and visited six continents.': 'سافر لوكا إلى أكثر من ١٣٤ دولة وزار ست قارات.',
    'Noon to three': 'من الظهر حتى الثالثة', 'Three to six': 'من الثالثة حتى السادسة', 'Six to half past eight': 'من السادسة حتى الثامنة والنصف', 'Half past eight to eleven': 'من الثامنة والنصف حتى الحادية عشرة'
  };

  const originalText = new WeakMap();
  let language = localStorage.getItem('bosco-reader-language') === 'ar' ? 'ar' : 'en';
  let observer;

  function translateText(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const original = originalText.get(node);
      const trimmed = original.trim();
      if (!trimmed) continue;
      const translated = translations[trimmed];
      if (language === 'ar' && translated) {
        const leading = original.match(/^\s*/)?.[0] || '';
        const trailing = original.match(/\s*$/)?.[0] || '';
        const localized = leading + translated + trailing;
        if (node.nodeValue !== localized) node.nodeValue = localized;
      } else if (language === 'en' && node.nodeValue !== original) {
        node.nodeValue = original;
      }
    }
  }

  function applyLanguage() {
    document.documentElement.lang = language === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('bosco-arabic', language === 'ar');
    const toggle = document.getElementById('language-toggle');
    if (toggle) {
      toggle.textContent = language === 'ar' ? 'English' : 'العربية';
      toggle.setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }
    translateText();
    localStorage.setItem('bosco-reader-language', language);
  }

  function mount() {
    const toolbar = document.querySelector('.reader-tools') || document.querySelector('.toolbar > div');
    if (toolbar && !document.getElementById('language-toggle')) {
      const button = document.createElement('button');
      button.id = 'language-toggle';
      button.type = 'button';
      button.className = 'language-toggle';
      button.addEventListener('click', () => {
        language = language === 'en' ? 'ar' : 'en';
        applyLanguage();
      });
      toolbar.appendChild(button);
    }
    if (!document.getElementById('bosco-language-style')) {
      const style = document.createElement('style');
      style.id = 'bosco-language-style';
      style.textContent = `
        .language-toggle{font:inherit;font-weight:700;cursor:pointer;border:1px solid currentColor;border-radius:999px;padding:.55em .9em;background:transparent;color:inherit;margin-inline-start:.35rem}
        html[dir="rtl"] .reader-toolbar,html[dir="rtl"] .reader-subbar,html[dir="rtl"] .page-controls,html[dir="rtl"] .toolbar{direction:ltr}
        html[dir="rtl"] .reader-inner,html[dir="rtl"] #book,html[dir="rtl"] .pages{direction:ltr}
        .bosco-arabic .sheet{direction:rtl;text-align:right;font-family:"Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif;line-height:1.75}
        .bosco-arabic .sheet .eyebrow,.bosco-arabic .sheet .date-label,.bosco-arabic .sheet .image-caption,.bosco-arabic .sheet .page-footer,.bosco-arabic .sheet .time-range{letter-spacing:0}
        .bosco-arabic .sheet .running-header,.bosco-arabic .sheet .masthead,.bosco-arabic .sheet .manager-layout{direction:rtl}
        .bosco-arabic .reader-subbar,.bosco-arabic .page-controls,.bosco-arabic .reader-toolbar,.bosco-arabic .toolbar{font-family:"Noto Naskh Arabic","Noto Sans Arabic",Tahoma,Arial,sans-serif}
      `;
      document.head.appendChild(style);
    }
    applyLanguage();
    if (!observer) {
      observer = new MutationObserver(records => {
        if (language !== 'ar') return;
        for (const record of records) {
          if (record.type === 'childList') {
            record.addedNodes.forEach(node => { if (node.nodeType === Node.TEXT_NODE) translateText(node.parentNode); else if (node.nodeType === Node.ELEMENT_NODE) translateText(node); });
          }
          if (record.type === 'characterData') translateText(record.target.parentNode);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
