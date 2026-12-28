const q=(t,o,i)=>({q:t,o:o.split('|'),a:o.split('|')[i]});
const tf=(t,v)=>q(t,'True|False',v?0:1);
const g=(t,a)=>({q:t,a,o:null});
const P=(t,qs,sc='',x='')=>({t,qs,sc,x});
const DATA=[
{name:'Level A0–A1',limit:'40–60',
L:[
P('Part 1. Two phone calls',[g('Call 1: Who is calling?','Peter'),g('What is his phone number?','0912 456|0912456'),g('Call 2: How many printers did Peter order?','6|six'),g('When will Mary send the new price list?','this afternoon')],
`W: Good morning, Star Office. This is Mary.
M: Hi Mary, this is Peter. Please call me back on oh nine one two, four five six.
W: Hello Peter. About your order.
M: Yes. I ordered six printers, not sixteen. Can you send a new price list?
W: Sure. I will send it this afternoon.`),
P('Part 2. Choose A, B or C',[q('How often does the man swim?','Every day|Twice a week|Once a month',1),q('When does the woman like walking?','Before work|At lunch|At night',0),q('Why does the man like the gym?',"It's cheap.|It's quiet.|It's near his office.",2),q('What does the woman want after exercise?','Some water|A shower|A sandwich',1),q('Who does the man play badminton with?','His brother|His colleagues|His wife',1)],
`W: Do you go swimming often?
M: Yes, twice a week. When do you exercise?
W: I walk before work. Do you go to the gym?
M: Yes. I like it because it is near my office.
W: After exercise, I just want a shower. Do you play any sports with friends?
M: I play badminton with my colleagues.`),
P('Part 3. True or False',[tf('Linh has a big family.',1),tf('Linh has two sisters.',0),tf('Her parents live in Hue.',1),tf('She visits them every week.',0),tf('At New Year, the family cooks together.',1)],
`W: My name is Linh. I have a big family. I have one sister and three brothers. My parents live in Hue. I visit them once a month. At New Year, we all cook together.`),
P('Part 4. Fill in the blanks',[g('The man found the café on a ______.','map'),g('The café is famous for its ______ coffee.','egg'),g('The soup was very ______.','hot'),g('The prices are ______.','low'),g('The staff were really ______.','friendly')],
`W: How did you find this café?
M: I found it on a map. It is famous for its egg coffee.
W: How was the food?
M: The soup was very hot. The prices are low, and the staff were really friendly.`)],
V:[
P('I. Choose the best answer',[q('Where is your office ______?','located|locating|locate',0),q('I work ______ the sales department.','on|in|at to',1),q('I have too much work. My ______ is heavy.','salary|workload|hometown',1),q('A: Who do you report to? B: ______','To Mr Nam.|At 9 o’clock.|By bus.',0),q('A: How often do you jog? B: ______','In the park.|Three times a week.|With my team.',1),q('A: Can you join the meeting? B: ______','Sorry, I am busy now.|It is a table.|I am twenty.',0),q('Our team must reach its sales ______.','clothes|meals|target',2),q('A: The printer does not work. B: ______','Let’s call the IT team.|I like it.|It is my hometown.',0)]),
P('II. Match the questions and answers',['When do you need the file?|By 3 p.m.','Why are you late?|The traffic was bad.','When did your headache start?|This morning.','What clothes do you like?|Simple clothes.','How did you find this shop?|A friend told me.','What do you want to talk about?|Next month’s plan.'].map((s,i,all)=>{const list=all.map(x=>x.split('|')[1]).sort();return{q:s.split('|')[0],o:list,a:s.split('|')[1]}}))],
R:[
P('Reading 1. Room for rent',[g('When can you move in?','1 March|March|in March'),g('Which floor is the room on?','second|2|2nd|the second floor'),g('How much is the rent?','$200|200|200 dollars'),g('What is free?','wifi|wi-fi|the wi-fi'),g('Who should you call?','Mr Binh|Mr. Binh')],'',
`ROOM FOR RENT
A small, clean room is free from 1 March. It is on the second floor of a new house near the market. The room has a bed, a desk and a window. You share the kitchen with two other people. The rent is $200 a month. Wi-Fi is free, but you pay for electricity. The bus stop is five minutes away. To see the room, please call Mr Binh after 6 p.m.`),
P('Reading 2. Email: True or False',[tf('The training is now on Wednesday.',1),tf('It starts at 9 a.m.',0),tf('It is in Room 2.',1),tf('Staff need to bring a laptop.',1),tf('Lunch is not free.',0),tf('Staff must reply by Monday.',1)],'',
`Subject: New training day
Hi all,
Our computer training is not on Tuesday now. It is on Wednesday, from 2 p.m. to 5 p.m., in Room 2. Please bring your laptop. We will learn the new booking program. Lunch before the class is free for everyone. Please tell me by Monday if you can come.
Thanks, Hoa`),
P('Reading 3. Choose a heading for each paragraph',['A busy morning','Lunch with friends','Helping customers','After work'].map((a,i)=>({q:'Paragraph '+(i+1),a,o:['A busy morning','After work','Helping customers','Lunch with friends','My holiday']})),'',
`MY DAY AT THE HOTEL
(1) I start at 7 a.m. I read emails, check the rooms and join a short meeting.
(2) Many guests ask me questions. I give them maps and book taxis for them.
(3) At noon I eat in the canteen. My colleagues and I talk and laugh.
(4) I finish at 4 p.m. Then I go cycling and cook dinner at home.`)],
W:[
{t:'Task 1. Email to your manager',p:'You cannot go to Friday’s meeting because you must meet a customer. Write an email to your manager. Explain why, suggest a new time and say how you can help.',s:'Dear Mr Nam,\nI am sorry, but I cannot go to the meeting on Friday morning because I must meet a customer. Can we meet on Friday at 3 p.m. instead? I can send you my sales notes before the meeting.\nThank you,\nLan'},
{t:'Task 2. Message to a friend',p:'You started a new sport. Write to a friend: say what sport, when you do it, why you like it, and invite your friend.',s:'Hi Mai,\nI started playing badminton last month. I play on Tuesday and Thursday evenings at the sports centre near my office. I like it because it is fun and I feel healthy. Would you like to play with me next week?\nSee you,\nHoa'}]},
{name:'Level A2–B2',limit:'100–120',
L:[
P('Part 1. Small talk: what are they talking about?',[q('Conversation 1','weekend plans|a project|food',0),q('Conversation 2','the weather|a new job|family',1),q('Conversation 3','a flat|health|a meeting',1),q('Conversation 4','school|shopping|traffic',2)],
`W: Are you doing anything on Saturday? M: We might drive to the beach.
M: How is it going at the new company? W: Great, my team is very helpful.
W: You sound tired. Are you all right? M: I have had a cold since Monday.
M: It took me an hour to get here. W: Same. The roads were packed.`),
P('Part 2. Four speakers: True or False',[tf('Speaker 1 says listening is key to good service.',1),tf('Speaker 1 says staff should answer very quickly without checking.',0),tf('Speaker 2 books most trips by phone app.',1),tf('Speaker 3 thinks deadlines are not important.',0),tf('Speaker 4 says a tidy shop window brings people in.',1)],
`W: Speaker one. For me, good service starts with listening. Check the facts before you answer.
M: Speaker two. I hardly ever visit a travel agent. I book almost everything on a phone app.
W: Speaker three. In my job, clients plan around our dates, so meeting deadlines really matters.
M: Speaker four. A neat, bright window display makes people stop and come inside.`),
P('Part 3. Short recordings',[q('What does she spend most money on?','rent|clothes|travel',0),q('How will the man pay?','in cash|by phone|by card',2),q('How much did sales rise?','about 10%|nearly 25%|over 50%',1),q('Who will lead the presentation?','Minh|Sara|David',1),q('What is he best at?','speaking in public|working with numbers|managing time',2)],
`W: Travel and clothes cost a bit, but rent takes most of my salary.
M: Can I pay with my phone? Oh, the system is down. I will use my card then.
W: Sales are up twenty four percent on last year.
M: David prepared the slides, but Sara is going to lead the presentation.
M: I am not a great speaker, and numbers are hard for me, but I always manage my time well.`),
P('Part 4. Short recordings',[q('What is wrong with the meeting room?','It is too small.|The projector is broken.|It is already booked.',1),q('What does the team most need?','trust|experience|competition',0),q('How does she feel about the new role?','worried|excited|angry',1),q('What will the company do to attract staff?','offer training|raise salaries|go to job fairs',2)],
`M: The room is big enough, but the projector will not turn on.
W: We have experienced people. What we need is to trust each other.
W: I got the team leader role. I can’t wait to start!
M: Raising salaries is too costly for now, so we will visit more job fairs.`)],
V:[
P('I. Choose the best response',[q('A: The guest says the price is too high. B: ______','Let’s explain what is included.|Let’s end the call.|The room is blue.',0),q('A: I can’t finish the plan by Monday. B: ______','You did it last year.|Which part can I help with?|Monday is a day.',1),q('A: How does the new system work? B: ______','It was expensive.|First you log in, then you choose a date.|I agree.',1),q('A: Ha did great work on the event. B: ______','Yes, she deserves praise.|Let’s take the credit.|No event is free.',0),q('A: We have three urgent jobs. B: ______','Let’s wait a month.|Let’s ignore them.|Let’s start with the nearest deadline.',2),q('A: Can we move Tuesday’s call? B: ______','Sure, is Wednesday OK?|The call was long.|I use a phone.',0)]),
P('II. Complete the text',[['1','handle|trust|join',0],['2','reliable|experienced|leads',2],['3','respect|cooperate|argue',0],['4','disagreements|cooperates|trusts',1],['5','conflict|resource|priority',0],['6','deadline|agreement|salary',1]].map(x=>q('Gap ('+x[0]+')',x[1],x[2])),'',
`Quan works in the events team at a hotel. His team (1) ___ all the conferences. Quan (2) ___ seven people. The older members know a lot, and everyone has great (3) ___ for them. The team does well because each person (4) ___ with the others. Sometimes there is (5) ___ over how to do a task. Quan listens to both sides until they reach an (6) ___.`)],
R:[
P('Reading 1. Email: True or False',[tf('The site visit is now earlier in the week.',1),tf('The group will have more people than before.',1),tf('Lunch will be in the garden.',0),tf('Phong will guide the whole visit.',0),tf('Questions should arrive before Friday noon.',0),tf('There is a plan if it rains.',1)],'',
`Subject: Changes to the client visit
Dear team,
The visit from Blue Wave Travel has moved from Thursday to Tuesday, 9 a.m. Twelve guests are coming instead of eight. Because of repairs in the garden, lunch will be served in the Lotus Room. Phong will lead the morning tour, and Vy will take over after lunch. Please send me your questions by Monday at noon. If it rains, we will skip the pool area and show a short video.
Regards, Anh`),
P('Reading 2. Intranet menu: match each need',[['A new worker wants to know who approves leave.','Leave and holidays'],['Someone cannot open their email.','IT help'],['A manager wants to book a room for twelve.','Room booking'],['A worker wants to learn a new skill.','Training courses'],['Someone wants to check this month’s pay date.','Payroll']].map(x=>q(x[0],'IT help|Leave and holidays|Payroll|Room booking|Staff canteen|Training courses',['IT help','Leave and holidays','Payroll','Room booking','Staff canteen','Training courses'].indexOf(x[1])))),
P('Reading 3. Read the article and choose',[q('What did staff first blame?','the guests|the small team|the lift',1),q('What was the real cause?','Requests were not recorded in one place.|There were too few rooms.|Staff refused to work.',0),q('Why not hire more people?','Nobody applied.|It would not fix the cause.|The hotel was closing.',1),q('What is the main lesson?','Always spend more.|Act before asking.|Find the cause first.',2)],'',
`Finding the real problem
Guests at a city hotel often complained that extra towels or pillows arrived late. The staff believed the housekeeping team was simply too small and asked the manager to hire more people.
Before deciding, she spent a week watching how requests were handled. Some came by phone, some through the front desk and others by message. Because there was no single list, some requests were forgotten and others were done twice.
Hiring would cost a lot and leave the confusion in place. Instead, she introduced one shared online list, with a name beside every task. Some staff found it strange at first. A month later, however, most requests were completed within fifteen minutes and complaints had clearly fallen.`)],
W:[
{t:'Task 1. Reply to a colleague',p:'Your colleague Kim writes: she is sick and cannot finish the training handbook due on Friday. Reply: agree to help, ask for files, suggest how to share the work, propose a time to check, and ask her to confirm.',s:'Hi Kim,\nI am sorry to hear you are not well. Of course I can help with the training handbook. Could you send me the latest version and tell me which sections are still missing? I suggest that I write the parts about check-in and guest complaints, and you check the safety section when you feel better. That way, we will not do the same work twice. Shall we have a short online call on Thursday at 2 p.m. to review everything before Friday? Please let me know if this plan works for you. Get well soon!\nBest,\nMinh'},
{t:'Task 2. Report and recommend',p:'Guests often wait too long at check-in. Email your manager: explain the problem and its effect, give one cause, compare two solutions, recommend one and suggest an immediate action.',s:'Dear Ms Lan,\nMany guests have complained about long waits at check-in, especially after 2 p.m. This affects their first impression and our online reviews. One likely cause is that most guests arrive together while only two staff are at the desk. We could hire another receptionist, which would help every day but is expensive. Alternatively, we could offer online check-in before arrival. It needs some setup, but it costs less and shortens the queue. I recommend online check-in. As a first step, could we ask one staff member to welcome waiting guests from tomorrow?\nBest regards,\nMinh'}]}];
DATA.forEach(d=>[['L',30],['V',20],['R',20]].forEach(([k,max])=>{const all=d[k].flatMap(p=>p.qs);all.forEach(x=>x.w=max/all.length)}));
