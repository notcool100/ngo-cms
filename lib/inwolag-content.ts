const paragraphsToHtml = (paragraphs: string[]) =>
	paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");

const bulletsToHtml = (items: string[]) =>
	`<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const sectionToHtml = (paragraphs: string[], bullets?: string[]) =>
	`${paragraphsToHtml(paragraphs)}${bullets ? bulletsToHtml(bullets) : ""}`;

const whoWeAreParagraphs = [
	"Indigenous Women Legal Awareness Group (INWOLAG) is a non-governmental, non-profit, and non-political organisation established on 19 August 2000 (3 Bhadra 2057 B.S.) by a group of seven Indigenous women lawyers committed to protecting and promoting the dignity, rights, and well-being of Indigenous communities, particularly women, in Nepal.",
	"INWOLAG was established for Indigenous women and girls, recognising the fact that national laws and legal systems often overlooked the distinct social, cultural, and linguistic traditions of Indigenous communities.",
	"Positioning itself as a trailblazing Indigenous women's rights organization, our vision is to build an equitable society free from discrimination and violence, where the collective rights of Indigenous communities are recognised and respected.",
];

const aboutObjectives = [
	"To increase access to justice to Indigenous women and children by providing legal aid service, legal counseling, legal advocacy and mediation to Indigenous women and children to secure their legal and human rights.",
	"To conduct investigation, study, and legal research on various issues of Indigenous peoples with a focus on Indigenous women and children, including international laws relating to Indigenous women and children.",
	"To advocate for the socioeconomic, cultural, educational, and intellectual agenda and issues of Indigenous women and children.",
	"To raise legal awareness among Indigenous peoples and marginalized communities to eliminate all forms of discrimination, exploitation, and violence against Indigenous women and children through publications, media partnerships, trainings, workshops, interactions, seminars, symposia, dialogues and talk programs.",
	"To monitor incidences of human rights violation, with a focus on violence against Indigenous women and children, and carry out field investigation where necessary.",
	"To work for effective implementation of international human rights standards with a focus on UNDRIP, ILO Convention 169, and CEDAW.",
	"To work for the political rights of Indigenous women, especially their representation at federal, provincial, and local levels.",
];

export const INWOLAG_CONTENT = {
	siteName: "INWOLAG",
	contactEmail: "inwolag9@gmail.com",
	address: "Manbhawan, Lalitpur",
	siteDescription:
		"Indigenous Women Legal Awareness Group (INWOLAG) advances Indigenous women's rights, access to justice, collective rights, gender-just climate action, and evidence-based advocacy in Nepal.",
	slogan: [
		"For Nepalese Indigenous Women",
		"By Nepalese Indigenous Women",
	],
	heroSummary:
		"INWOLAG is a non-governmental, non-profit, and non-political organisation established on 19 August 2000 by seven Indigenous women lawyers committed to protecting and promoting the dignity, rights, and well-being of Indigenous communities, particularly women, in Nepal.",
	whoWeAre: whoWeAreParagraphs,
	whatWeDo:
		"INWOLAG focuses on advancing Indigenous women's rights and access to justice through a holistic approach combining legal aid, advocacy, awareness, research, and empowerment.",
	whatWeDoAreas: [
		"Legal Aid (Access to Justice)",
		"Indigenous Collective Rights (Right to Land, Natural Resources and Territories)",
		"Conservation and Protected Parks",
		"Gender Just Climate",
		"Research, Publications and Policy",
	],
	whyWeDo:
		"INWOLAG's objectives stem from a deep commitment to justice, equity, and empowerment for Indigenous women and communities long marginalised by Nepal's legal and socio-political structures.",
	objectives: [
		"Increase access to justice for Indigenous women and girls.",
		"Eliminate discrimination, exploitation, and violence through awareness and advocacy.",
		"Uphold Indigenous collective rights, including land, resources, and traditional knowledge.",
		"Support community resilience against structural inequalities, gender-based violence, and climate and development impacts.",
		"Promote Indigenous women's leadership and representation in decision-making processes.",
	],
	aboutObjectives,
	governanceOrgChart: {
		title: "Chairperson",
		names: ["Adv. Indira K. Shreesh"],
		children: [
			{ title: "Vice Chairperson", names: ["Adv. Uma Tamang"] },
			{ title: "General Secretary", names: ["Adv. Kaushila Rai"] },
			{ title: "Treasurer", names: ["Adv. Ritu Thapa"] },
			{
				title: "Executive Members",
				names: ["Adv. Mon Kumari Rai", "Adv. Rita Sherpa", "Adv. Jayanti Rai"],
			},
			{ title: "General Members" },
		],
	},
	staffOrgChart: {
		title: "Executive Director",
		names: ["(ED)"],
		children: [
			{ title: "Program/Project Coordinator" },
			{ title: "Finance/Admin Officer" },
			{
				title: "District Focal Person",
				children: [{ title: "Community Mobiliser" }],
			},
			{ title: "Legal/Program Officer" },
			{ title: "Office Assistant" },
			{ title: "Project/Program Assistant" },
			{ title: "Psychosocial Counselor" },
		],
	},
	reachSummary:
		"INWOLAG has extended its work across 40 districts in all seven provinces of Nepal, particularly in regions with a high concentration of Indigenous populations and significant human rights challenges.",
	stats: [
		{ value: "25+", label: "Years of advocacy" },
		{ value: "40", label: "Districts reached" },
		{ value: "7", label: "Provinces reached" },
		{ value: "7", label: "Founding women lawyers" },
	],
	partners: [
		"NFDIN",
		"TEWA",
		"FWLD",
		"Mama Cash",
		"FIMI",
		"RRI",
		"NGO Forum on ADB",
		"Coalition for Human Rights in Development",
		"AIPP",
		"Women's Fund Asia (WFA)",
		"Global Greengrants Fund (GGF)",
		"Global Alliance for Green and Gender Action (GAGGA)",
	],
	mediaLinks: [
		"https://www.youtube.com/watch?v=ahGEuSm2sZ8",
		"https://www.youtube.com/watch?v=gcCUzUYFtQ8",
		"https://www.youtube.com/watch?v=14v3lVDglBU",
		"https://www.youtube.com/watch?v=5LycovAb6Go",
		"https://www.youtube.com/watch?v=6h-iDbUuRAU",
		"https://www.youtube.com/watch?v=kekdYDBBacU",
		"https://www.youtube.com/watch?v=no0g4BdSwGc",
	],
	thematicAreas: [
		{
			title: "Legal Aid (Access to Justice)",
			slug: "legal-aid-access-to-justice",
			description:
				"Free legal awareness, counseling, litigation, and psychosocial support for Indigenous women survivors of violence and rights violations.",
			content:
				sectionToHtml([
					"INWOLAG provides legal awareness, counseling, litigation, and psychosocial services to Indigenous women survivors of violence and rights violations, all for free.",
					"As a leading advocate for Indigenous women's rights, we bridge access to justice and empowerment at both the local and national levels.",
					"Under its awareness-raising initiatives, INWOLAG organises seminars, workshops, and voter education programs on topics such as caste discrimination, Indigenous women's rights in the constitution, and inclusive policies.",
					"INWOLAG has also filed three notable Public Interest Litigations (PIL): a case challenging the discriminatory tenure and representation of nominated women board members under the National Foundation for Upliftment of Aadibasi/Janjati Act, 2058 (2002); a 2009 PIL, filed together with LAHURNIP, NIWF-Nepal, NGO-FONIN and other Indigenous Peoples' Organizations, that secured a Supreme Court directive to amend electoral laws for direct representation of Indigenous Peoples in the Constituent Assembly; and an ongoing case in the Supreme Court seeking to annul Nepal's REDD+ process on the grounds that it threatens the rights of Indigenous peoples and dependent communities.",
				]),
			focus: "Public Interest Litigation",
			activities: [
				{ name: "Rupandehi Workshop – KAAGAPAY", date: "2023-07-20" },
			],
			milestones: [
				{
					date: "2059 B.S. (2002)",
					title: "PIL: Discriminatory Board Membership Terms (NFDIN Act)",
					description:
						"Supreme Court petition challenging the National Foundation for Upliftment of Aadibasi/Janjati Act's discriminatory, shorter tenure for nominated women board members — decided by a Special Bench (Decision No. 7217, Writ No. 82).",
				},
				{
					date: "2009 – 2013",
					title: "PIL: Representation of Indigenous Peoples in the Constituent Assembly",
					description:
						"Filed with LAHURNIP, NIWF-Nepal, NGO-FONIN and other Indigenous Peoples' Organizations; the Supreme Court's 2013 directive ordered amendments to electoral laws to secure direct representation of Indigenous Peoples in the Constituent Assembly.",
				},
				{
					date: "20 Jul 2023",
					title: "Rupandehi Workshop – KAAGAPAY",
					description: "Community legal-awareness workshop held in Rupandehi.",
				},
				{
					date: "Ongoing",
					title: "PIL: Challenging Nepal's REDD+ Process",
					description:
						"Supreme Court case seeking an interim order against implementing REDD+ in Nepal on the grounds that it risks violating the rights of Indigenous peoples and dependent communities.",
				},
			] as { date: string; title: string; description?: string }[],
			featured: true,
		},
		{
			title: "Indigenous Collective Rights",
			slug: "indigenous-collective-rights",
			description:
				"Advancing collective ownership, identity, self-determination, and Free, Prior and Informed Consent (FPIC).",
			content:
				sectionToHtml([
					"INWOLAG promotes the collective ownership, identity, and self-determination of Indigenous communities by safeguarding their ancestral lands, cultures, and traditions.",
					"With a strong emphasis on the principle of Free, Prior and Informed Consent (FPIC), we support Indigenous peoples' right to make decisions about their lands, territories, and resources before any development or policy is implemented.",
				]),
			focus: "Right to Self-determination of Indigenous Communities",
			activities: [] as { name: string; date?: string }[],
			milestones: [] as { date: string; title: string; description?: string }[],
			featured: true,
		},
		{
			title: "Conservation and Protected Parks",
			slug: "conservation-and-protected-parks",
			description:
				"Research, advocacy, and legal analysis on Indigenous peoples' rights within conservation and protected area governance.",
			content:
				sectionToHtml([
					"INWOLAG works on conservation governance and protected area policies to ensure Indigenous peoples, women, and local communities are not displaced, criminalized, or excluded from their ancestral territories.",
					"Our work examines laws, conservation practices, benefit-sharing systems, and the lived experiences of Indigenous communities in and around protected areas.",
				]),
			focus: null as string | null,
			activities: [] as { name: string; date?: string }[],
			milestones: [] as { date: string; title: string; description?: string }[],
			featured: true,
		},
		{
			title: "Gender Just Climate",
			slug: "gender-just-climate",
			description:
				"Livelihood training and climate resilience work that centers Indigenous women's knowledge, rights, and adaptive capacity.",
			content:
				sectionToHtml([
					"INWOLAG provides livelihood training programs for Indigenous women to help them mitigate and adapt to the impacts of climate change.",
					"These trainings equip women with practical skills and sustainable practices that strengthen both environmental resilience and economic independence.",
				]),
			focus: null as string | null,
			activities: [] as { name: string; date?: string }[],
			milestones: [] as { date: string; title: string; description?: string }[],
			featured: true,
		},
		{
			title: "Research and Publications",
			slug: "research-and-publications",
			description:
				"Evidence-based documentation and publications that amplify Indigenous women's voices and inform rights-based policymaking.",
			content:
				sectionToHtml([
					"Research and documentation remain central to INWOLAG's strategy of evidence-based lobby and advocacy.",
					"Over 25 years, the organisation has led multiple research projects documenting the impacts of development projects on Indigenous Peoples, amplifying Indigenous women's voices, and providing data for rights-based policymaking.",
				]),
			focus: null as string | null,
			activities: [] as { name: string; date?: string }[],
			milestones: [
				{
					date: "Nov 2021",
					title:
						"Aspiration and Realities to Imagine Violence-Free Lives for Indigenous Women and Women with Disabilities",
					description:
						"Joint initiative with NIDWAN examining intersecting discrimination faced by Indigenous women and Indigenous women with disabilities, feeding into the Beijing+25 review process.",
				},
				{
					date: "2022",
					title: "CEDAW General Recommendation No. 39 — Nepali Translation",
					description:
						"Nepali-language translation of CEDAW's framework on the rights of Indigenous women and girls, making the international standard accessible to Nepali communities and policymakers.",
				},
				{
					date: "2024",
					title:
						"Exploring Sustainability in Trophy Hunting Practices at Dhorpatan Hunting Reserve",
					description:
						"Assessed the socioeconomic, cultural, and ecological sustainability of trophy hunting in the Dhorpatan Hunting Reserve.",
				},
				{
					date: "2024",
					title:
						"Perception of Indigenous Bote and Tharus on Conservation Approaches, Chitwan National Park",
					description:
						"Surveyed Bote and Tharu households on land ownership, park policy, and human-wildlife conflict in Chitwan National Park's buffer zone.",
				},
				{
					date: "Sep 2024",
					title:
						"Socio-Economic Perceptions of Communities around Dhorpatan Hunting Reserve",
					description:
						"Examined livelihoods, education, and conservation perceptions of Indigenous Peoples and Local Communities around the Dhorpatan Hunting Reserve.",
				},
				{
					date: "Oct 2024",
					title:
						"Perception of Indigenous Peoples on Conservation, Koshi Tappu Wildlife Reserve",
					description:
						"Studied Indigenous Majhi communities' experiences with conservation governance and human-wildlife conflict in the Koshi Tappu Wildlife Reserve buffer zone.",
				},
				{
					date: "Jan 2025",
					title: "Testimonies of Tanahu Hydropower-Affected Magar Indigenous Women",
					description:
						"Documented Magar women's testimonies on the loss of ancestral land, culture, and livelihoods caused by the Tanahu Hydropower Project.",
				},
				{
					date: "May 2025",
					title: "Assessing Gender Impacts of Proposed Iron Mining in Jhumlawang",
					description:
						"Examined the gendered risks of a proposed iron mining project for Indigenous Magar and Dalit women in East Rukum.",
				},
				{
					date: "May 2025",
					title: "Women & Rivers (Beyond Borders)",
					description:
						"Cross-border study on Indigenous women's knowledge and river rejuvenation across seven river valleys in Nepal and India.",
				},
				{
					date: "Jun 2025",
					title:
						"Beyond the Dam: Intangible Loss and Damage to the Magar Indigenous Communities",
					description:
						"Documented the cultural and identity-related losses experienced by the Magar community affected by the Tanahu Hydropower Project.",
				},
				{
					date: "Dec 2025",
					title:
						"Baseline Report: Land-for-Land Compensation for the Tanahu Hydropower Project",
					description:
						"Documents the Magar community's collective land claims and demand for land-for-land compensation for territory submerged by the Tanahu Hydropower Project.",
				},
				{
					date: "Policy Review",
					title: "Does Nepal's Protected Area System Recognize Indigenous Peoples and Women?",
					description:
						"Review of Nepal's protected-area legislation and its treatment of Indigenous peoples and women.",
				},
				{
					date: "Policy Review",
					title: "Indigenous Rights in Nepal's Protected Areas: Policy Analysis",
					description:
						"Analysis of Nepal's National Parks and Wildlife Conservation Act and related regulations against Indigenous and women's rights standards.",
				},
			] as { date: string; title: string; description?: string }[],
			featured: true,
		},
	],
	aboutSections: [
		{
			title: "Our Mission",
			subtitle: "An egalitarian and prospective society",
			type: "mission",
			order: 1,
			content: sectionToHtml([
				"To create an egalitarian and prospective society where there is no domination and discrimination based on race, caste, ethnicity, language, religion, culture, gender, class, and region.",
			]),
		},
		{
			title: "Our Vision",
			subtitle: "Recognition and respect",
			type: "vision",
			order: 1,
			content: sectionToHtml([
				"To create a condition where Indigenous women are recognized, and the language and culture of Indigenous peoples are respected.",
			]),
		},
		{
			title: "Who We Are",
			subtitle: "Established on 19 August 2000",
			type: "history",
			order: 1,
			content: sectionToHtml(whoWeAreParagraphs),
		},
		{
			title: "Our Objectives",
			subtitle: "Justice, dignity, and collective rights",
			type: "history",
			order: 2,
			content: sectionToHtml([], aboutObjectives),
		},
	],
	teamMembers: [
		{
			name: "Adv. Indira Kumari Shreesh",
			position: "Founder / Chairperson",
			teamType: "BOARD",
			order: 1,
			bio: "Advocate Indira Kumari Shreesh is a senior legal practitioner and human rights scholar with over two decades of experience in advancing Indigenous peoples' rights, gender justice, and environmental governance. She holds a Master of Laws (LL.M.) in Human Rights and Gender Justice from Kathmandu School of Law, Purbanchal University, where she specialized in constitutional law, international human rights law, and legal protections for marginalized and Indigenous communities. She further completed a one-year postgraduate degree in Indigenous Studies and Development (MIED) from Kathmandu University, enhancing her interdisciplinary expertise in Indigenous land tenure systems, conservation governance, traditional livelihoods, and sustainable development policy. Her academic and research focus includes Indigenous land rights, conservation-induced displacement, hydropower and infrastructure impacts, livelihood protection, and intellectual property rights related to Indigenous knowledge and women's rights. Advocate Shreesh served as a Legal Fellow with the World Forum for Access to Justice (2013–2017) and was selected for the U.S. Government's International Visitor Leadership Program (IVLP). She is a practicing advocate at the Supreme Court of Nepal and the Founder and Chairperson of the Indigenous National Women Lawyers Association Group (INWOLAG).",
		},
		{
			name: "Adv. Uma Tamang",
			position: "Founder / Vice Chairperson",
			teamType: "BOARD",
			order: 2,
			bio: "Uma Tamang is an Advocate and a dedicated human rights defender who has been working in the field of women's and children's rights for over two decades. She holds a Master's degree in Sociology from Trichandra College, Tribhuvan University, a Bachelor of Law from Nepal Law Campus, Tribhuvan University, and a Master's in Indigenous Education and Development from Kathmandu University. Since 2001, she has worked with Maiti Nepal as a Senior Legal Officer, trainer, and advocate, providing legal aid, leading awareness programs, and supporting survivors of human trafficking and gender-based violence. She is a member of the National Coordinating Committee for Controlling Human Trafficking (NCCHT), General Secretary of the National Network for Safe Migration (NNSM), an advisor to Bishwas Nepal, and a member of the Human Rights Treaty Monitoring Coordination Committee (HRTMCC). Uma Tamang has been directly involved in more than 200 cases related to human trafficking and sexual violence, including high-risk cross-border rescue missions, and has helped more than 60 orphaned children obtain citizenship and legal identity documents. As a founding member of INWOLAG, she has contributed to lobbying efforts and policy reviews from a Gender Equality and Social Inclusion (GESI) perspective, including engagement with the Legal Aid Act, Civil Code, and Criminal Code. She was awarded the Nepal Women Leaders Award (2018) by CMO Asia and the CNI Award (2022) by the Confederation of Nepalese Industries.",
		},
		{
			name: "Adv. Kaushila Rai",
			position: "Founder / General Secretary",
			teamType: "BOARD",
			order: 3,
			bio: "Kaushila Rai is an advocate and social activist with over 25 years of experience in Nepal's legal sector. She describes herself as a \"social engineer,\" reflecting her long-standing commitment to creating meaningful change through law, advocacy, and community engagement. She is a founding member of INWOLAG and currently serves as its General Secretary, where she works closely on advancing the rights of Indigenous women. Her work focuses on human rights, gender justice, and the empowerment of marginalized communities, with a strong emphasis on advocacy for Indigenous Peoples' women, including policy analysis related to CEDAW and research on land rights and Free, Prior and Informed Consent (FPIC). Previously, she served as Treasurer of the High Court Bar Association (Patan). She holds an LL.M. in Human Rights and Gender Justice and a Master's in Indigenous Education Development (MIED) from Kathmandu University, with certifications in court-referred mediation, trial advocacy, and Training of Trainers (TOT) for civil and criminal codes. She is a licensed member of the Nepal Bar Council (No. 4683) and continues to actively practice law.",
		},
		{
			name: "Adv. Ritu Thapa Magar",
			position: "Founder / Treasurer",
			teamType: "BOARD",
			order: 4,
			bio: "Advocate Ritu Thapa is an Indigenous lawyer, human rights advocate, and trainer with over two decades of experience advancing the rights of Indigenous Peoples, particularly women and girls in Nepal. Her work focuses on strengthening access to justice, addressing violence against women (VAW), and advancing Indigenous Peoples' rights, including Free, Prior, and Informed Consent (FPIC), land rights, and equitable development, including legal advocacy for communities affected by large-scale development projects such as the Tanahu Hydropower Project. She holds a Master's degree in Law from the University of Pune and a Master's in Indigenous Education and Development from Kathmandu University. She is an alumna of the Human Rights Advocates Program (HRAP) and Indigenous Studies at Columbia University, New York, and has participated in international leadership programs including the East-West Center's Asia Pacific Leadership Program. She is a Distinguished Humphrey Fellow in Indigenous Peoples' Rights, was recognized as the second top-performing woman in the Advocate License Examination by the Nepal Bar Council, and is a recipient of the Nainoa Thompson Award from the East-West Center, University of Hawai'i.",
		},
		{
			name: "Adv. Mon Kumari Rai",
			position: "Board Member",
			teamType: "BOARD",
			order: 5,
			bio: "Mon Kumari Rai holds a Bachelor in Law from Tribhuvan University and serves as a board member of INWOLAG. She has been active in promoting the rights of women and Indigenous communities through advocacy, free legal aid, training, and legal awareness on gender-based violence.",
		},
		{
			name: "Adv. Jayanti Rai",
			position: "Board Member",
			teamType: "BOARD",
			order: 6,
			bio: "Board member of INWOLAG supporting the organisation's leadership and advocacy for Indigenous women's rights.",
		},
		{
			name: "Adv. Rita Sherpa",
			position: "Board Member",
			teamType: "BOARD",
			order: 7,
			bio: "Board member of INWOLAG contributing to legal awareness, advocacy, and the advancement of Indigenous women's rights.",
		},
		{
			name: "Adv. Sarada Subba",
			position: "Advisory Council / Founder",
			teamType: "ADVISORY",
			order: 1,
			bio: "Sarada Subba is the founding chairperson of INWOLAG. She is a human rights lawyer with a Master's in Human Rights and Gender Justice from Kathmandu School of Law (KSL). She has been actively working as an activist for promoting the rights of women and Indigenous communities through advocacy, free legal aid, and training. She actively advises the board on their activities and engages in the organisation's programs.",
		},
		{
			name: "Adv. Kshatra Kumari Gurung",
			position: "Advisory Council / Founder",
			teamType: "ADVISORY",
			order: 2,
			bio: "Founder and advisory council member supporting INWOLAG's long-term vision and organisational guidance.",
		},
		{
			name: "Adv. Basundhara Thapa",
			position: "Advisory Council / Founder",
			teamType: "ADVISORY",
			order: 3,
			bio: "Founder and advisory council member contributing to institutional memory, rights advocacy, and strategic guidance.",
		},
		{
			name: "Yasokanti Bhattachan",
			position: "Advisory Council",
			teamType: "ADVISORY",
			order: 4,
			bio: "Advisory council member supporting INWOLAG's work on Indigenous peoples' rights and community accountability.",
		},
		{
			name: "Gita Thapa",
			position: "Focal Person / Tanahu",
			teamType: "FOCAL",
			order: 1,
			bio: "Local focal person coordinating community engagement and support in Tanahu.",
		},
		{
			name: "Punam Shrestha",
			position: "Focal Person / Banke",
			teamType: "FOCAL",
			order: 2,
			bio: "Local focal person supporting outreach and coordination in Banke.",
		},
		{
			name: "Kamala Bahik",
			position: "Focal Person / Rupandehi",
			teamType: "FOCAL",
			order: 3,
			bio: "Local focal person supporting awareness and community-level coordination in Rupandehi.",
		},
		{
			name: "Anita Rai",
			position: "Focal Person / Koshi",
			teamType: "FOCAL",
			order: 4,
			bio: "Local focal person supporting regional coordination and community engagement in Koshi Province.",
		},
		{
			name: "Phulmati Mahato",
			position: "Focal Person / Kanchanpur",
			teamType: "FOCAL",
			order: 5,
			bio: "Local focal person supporting INWOLAG's field presence and community connections in Kanchanpur.",
		},
	],
	publications: [
		{
			title:
				"Exploring Sustainability in Trophy Hunting Practices at Dhorpatan Hunting Reserve, Nepal: A Balancing Act?",
			slug: "exploring-sustainability-in-trophy-hunting-practices-2024",
			authorName: "Adv. Indira Kumari Shreesh" as string | null,
			type: "REPORT",
			publishedAt: "2024-09-01" as string | null,
			featured: true,
			description: sectionToHtml([
				"This 2024 study assesses the sustainability of the Dhorpatan Hunting Reserve by examining socioeconomic, cultural, and ecological impacts on Indigenous Peoples and Local Communities (IPLCs), wildlife trends, land cover change, and the financial viability of trophy hunting.",
				"The findings highlight tensions between conservation policies and Indigenous rights, declining wildlife populations, livelihood pressures, and the urgent need for inclusive, Indigenous-driven conservation strategies.",
			], [
				"Keywords: Cultural, Dalits, DHR, Ecological, IPLCs, Naur, Socioeconomic, Trophy hunting.",
			]),
		},
		{
			title: "Testimonies of Tanahu Hydropower affected Magar Indigenous Women",
			slug: "testimonies-of-tanahu-hydropower-affected-magar-indigenous-women",
			authorName: "Adv. Ritu Thapa" as string | null,
			type: "REPORT",
			publishedAt: "2025-01-01" as string | null,
			featured: true,
			description: sectionToHtml([
				"This research documents how the Tanahu Hydropower Project threatens the ancestral lands, cultural spaces, spiritual sites, and traditional livelihoods of Magar Indigenous women.",
				"Through first-hand testimonies, it shows the gap between formal protections and lived realities, calling for the meaningful implementation of FPIC and the right to self-determination.",
			], [
				"Keywords: Right to Self-Determination, Lived Experiences, Resilience, Traditional Livelihoods.",
			]),
		},
		{
			title: "Women & Rivers (Beyond Borders)",
			slug: "women-and-rivers-beyond-borders",
			authorName: null as string | null,
			type: "REPORT",
			publishedAt: "2025-05-01" as string | null,
			featured: true,
			description: sectionToHtml([
				"This cross-border study explores the causes of dying rivers and pathways for river restoration across Nepal and India, with a focus on Indigenous communities and women living near seven river valleys.",
				"It documents how dam construction, deforestation, pollution, and climate change are disrupting river systems, weakening customary management, and disproportionately burdening women who remain marginalized in decision-making.",
			], [
				"Keywords: Gender and Water, Indigenous Knowledge, Riverine Communities, Community-based river governance, Water Security.",
			]),
		},
		{
			title:
				"Beyond the Dam: Intangible Loss and Damage to the Magar Indigenous Communities in Nepal",
			slug: "beyond-the-dam-intangible-loss-and-damage",
			authorName: null as string | null,
			type: "REPORT",
			publishedAt: "2025-06-01" as string | null,
			featured: true,
			description: sectionToHtml([
				"This research documents the profound intangible and long-term losses experienced by the Indigenous Magar community affected by the Tanahu Hydropower Project on Nepal's Seti River.",
				"It focuses on cultural heritage erosion, identity and language disruption, and the undermining of Indigenous knowledge systems, arguing for development approaches that recognize sacred rivers and cultural assets.",
			], [
				"Keywords: Loss and Damage, Intangible Losses, Indigenous Rights Protection, Cultural Asset.",
			]),
		},
		{
			title:
				"Assessing Gender Impacts of Proposed Iron Mining in Jhumlawang, Bhume Rural Municipality-3, East Rukum",
			slug: "assessing-gender-impacts-of-proposed-iron-mining-jhumlawang",
			authorName: "Adv. Indira Kumari Shreesh, Dr. Kamal Thapa" as string | null,
			type: "REPORT",
			publishedAt: "2025-05-15" as string | null,
			featured: false,
			description: sectionToHtml([
				"This technical survey examines the gendered impacts of a proposed iron mining project on Indigenous Magar and Dalit women in Jhumlawang, East Rukum.",
				"It highlights poverty, dependence on natural resources, risks of gender-based violence, environmental harm, weak project awareness, and the urgent need for FPIC, community-led assessments, and transparent benefit-sharing.",
			], [
				"Keywords: Iron Mining, Gendered Impacts, Alternative Livelihoods, Resource Governance, Extractive Industries.",
			]),
		},
		{
			title:
				"Assessing Socio-Economic, Education, and Perceptions of Indigenous Peoples and Local Communities in and around Dhorpatan Hunting Reserve, Nepal",
			slug: "assessing-socio-economic-education-and-perceptions-dhorpatan",
			authorName: "Dr. Kamal Thapa" as string | null,
			type: "REPORT",
			publishedAt: "2024-09-15" as string | null,
			featured: false,
			description: sectionToHtml([
				"This study explores socioeconomic conditions, education, and conservation perceptions among Indigenous Peoples and Local Communities in and around Dhorpatan Hunting Reserve.",
				"It documents livelihood insecurity, gender disparities in education, weakening customary institutions, and deep dissatisfaction with prevailing conservation approaches, calling for stronger community-led conservation systems.",
			], [
				"Keywords: Community-based Conservation, Conservation Governance, Indigenous Peoples and Local Communities (IPLCs), Socioeconomic Inequality.",
			]),
		},
		{
			title:
				"Perception of Indigenous Bote and Tharus on Existing Conservation Approaches in Paithani Village of Chitwan National Park and Buffer Zone",
			slug: "perception-of-bote-and-tharus-on-conservation-approaches-patihani",
			authorName: "Dr. Kamal Thapa, Adv. Indira Kumari Shreesh, Adv. Mon Kumari Rai, Arzoo Rana Thapa" as string | null,
			type: "REPORT",
			publishedAt: "2024-08-01" as string | null,
			featured: false,
			description: sectionToHtml([
				"This study evaluates the perceptions of Bote and Tharu Indigenous peoples regarding conservation approaches in and around Chitwan National Park and its buffer zone.",
				"It highlights landlessness, exclusion from management, fear of wildlife conflict, and the need for recognition of Indigenous laws, improved benefit-sharing, and stronger participatory mechanisms.",
			], [
				"Keywords: Bote, Chitwan, Indigenous rights, National Park, Rhino, Tharu, Tiger, Women.",
			]),
		},
		{
			title:
				"Perception of Indigenous Peoples on Existing Conservation Approaches in Barahakshetra Municipality-11, Koshi Tappu Wildlife Reserve, Nepal",
			slug: "perception-of-indigenous-peoples-on-conservation-approaches-koshi-tappu",
			authorName: "Dr. Kamal Thapa, Adv. Indira Kumari Shreesh, Adv. Kaushila Rai, Adv. Uma Tamang" as string | null,
			type: "REPORT",
			publishedAt: "2024-10-01" as string | null,
			featured: false,
			description: sectionToHtml([
				"This study examines the perceptions of Indigenous Majhi communities toward conservation practices in the Koshi Tappu Wildlife Reserve buffer zone.",
				"It documents economic vulnerability, dissatisfaction with reserve management, human-wildlife conflict, and continued reliance on customary institutions, recommending more inclusive and community-centered conservation governance.",
			], [
				"Keywords: Majhi Community, Wildlife Reserve, Human-wildlife Conflict, Benefit-sharing Mechanisms, Participatory Resource Management.",
			]),
		},
		{
			title:
				"Aspiration and Realities to Imagine Violence Free Lives for Indigenous Women and Indigenous Women with Disabilities",
			slug: "aspiration-and-realities-violence-free-lives",
			authorName: "Sushila Kumari Thapa Magar" as string | null,
			type: "REPORT",
			publishedAt: "2021-11-01" as string | null,
			featured: false,
			description: sectionToHtml([
				"This research, developed under the joint initiative 'Claiming Our Voices: Beijing+25 Review and Follow-Up,' centers the lived realities of violence against Indigenous Women and Indigenous Women with Disabilities in Nepal.",
				"It calls for more inclusive policies and interventions by documenting intersecting discrimination, barriers to justice, and the need for evidence-based advocacy grounded in lived experience.",
			], [
				"Keywords: Social Justice, Feminist Advocacy, Access to Justice, Indigenous Women, Indigenous Women with Disability.",
			]),
		},
		{
			title:
				"Baseline Report for Addressing Collective Land in Relation to Land-for-Land Compensation",
			slug: "baseline-report-for-addressing-collective-land-compensation",
			authorName: "Nanda Kandangwa" as string | null,
			type: "REPORT",
			publishedAt: "2025-12-01" as string | null,
			featured: false,
			description: sectionToHtml([
				"This baseline report documents the claims of Indigenous Magar communities whose ancestral and collective lands are being submerged by the Tanahu Hydropower Project.",
				"It draws on domestic and international law to argue for land-for-land compensation, recognition of customary land, implementation of FPIC, and accountability from the project, the state, and international financiers.",
			], [
				"Keywords: Indigenous Land Rights, Customary Law, Land for land compensation, Free, Prior and Informed Consent.",
			]),
		},
		{
			title:
				"CEDAW General Recommendation 39 on the Rights of Indigenous Women and Girls (Nepali Translation)",
			slug: "cedaw-general-recommendation-39-nepali-translation",
			authorName: null as string | null,
			type: "OTHER",
			publishedAt: "2022-01-01" as string | null,
			featured: false,
			description: sectionToHtml([
				"This Nepali translation of CEDAW General Recommendation 39 outlines the structural and intersecting discrimination faced by Indigenous women and girls, and clarifies state obligations under international law.",
				"It emphasizes self-determination, meaningful consultation, environmental justice, and protection for Indigenous women as rights-holders, knowledge-bearers, and defenders.",
			]),
		},
		{
			title:
				"Indigenous Rights in Nepal's Protected Areas: Policy Analysis of the National Parks and Wildlife Conservation Act",
			slug: "indigenous-rights-in-nepals-protected-areas-policy-analysis",
			authorName: null as string | null,
			type: "REPORT",
			publishedAt: null as string | null,
			featured: false,
			description: sectionToHtml([
				"This review examines whether Nepal's current protected area legislation is compatible with the rights of Indigenous peoples, women, and local communities who live in and around protected areas.",
				"It concludes that prevailing laws remain exclusionary and recommends legal reform, stronger implementation of international standards, empirical review of abuses in protected areas, and greater recognition of Indigenous leadership and participation.",
			]),
		},
		{
			title:
				"Does Nepal's Protected Area System Recognize Indigenous Peoples and Indigenous Women?",
			slug: "does-nepals-protected-area-system-recognize-indigenous-peoples-and-women",
			authorName: null as string | null,
			type: "REPORT",
			publishedAt: null as string | null,
			featured: false,
			description: sectionToHtml([
				"Review report on the legislation of the protected area system in Nepal, examining how Indigenous peoples and women have become refugees within the protected area system.",
			]),
		},
	],
	volunteerOpportunities: [
		{
			title: "Legal Awareness Support",
			description:
				"Support community legal awareness sessions, paralegal outreach, and documentation related to access to justice for Indigenous women and girls.",
			commitment: "Flexible, based on campaigns and community sessions",
			skills: ["Legal literacy", "Community facilitation", "Documentation"],
		},
		{
			title: "Research and Documentation",
			description:
				"Contribute to research assistance, field notes, translation, transcription, and documentation that strengthens evidence-based advocacy.",
			commitment: "Project-based, remote or field support",
			skills: ["Research", "Writing", "Translation"],
		},
		{
			title: "Advocacy and Outreach",
			description:
				"Help amplify Indigenous women's voices through public education, campaign coordination, and outreach with communities and partner networks.",
			commitment: "Flexible, campaign-driven",
			skills: ["Advocacy", "Communication", "Networking"],
		},
		{
			title: "Media and Storytelling",
			description:
				"Support content preparation, interviews, summaries, and digital storytelling around rights, climate justice, and collective land struggles.",
			commitment: "Flexible, digital-first",
			skills: ["Editing", "Content creation", "Interview support"],
		},
		{
			title: "Field Coordination",
			description:
				"Assist coordination with focal persons, workshops, consultations, and community meetings across districts and provinces.",
			commitment: "Event or field based",
			skills: ["Coordination", "Logistics", "Teamwork"],
		},
		{
			title: "Partner and Event Support",
			description:
				"Help with trainings, dialogues, publication launches, and partner engagements focused on Indigenous women's rights and policy advocacy.",
			commitment: "Occasional, event-based",
			skills: ["Event support", "Hospitality", "Organisation"],
		},
	],
	donationAreas: [
		{
			title: "Access to Justice",
			description:
				"Support free legal aid, counseling, litigation support, and awareness work for Indigenous women and girls.",
		},
		{
			title: "Collective Rights Advocacy",
			description:
				"Strengthen advocacy on land, territory, natural resources, customary law, and Free, Prior and Informed Consent.",
		},
		{
			title: "Gender Just Climate Work",
			description:
				"Back livelihood training, climate resilience, and community-led adaptation initiatives centered on Indigenous women.",
		},
		{
			title: "Research and Publications",
			description:
				"Enable field research, translation, publications, and evidence-based policy advocacy grounded in community realities.",
		},
	],
	contactFaqs: [
		{
			question: "How can I collaborate with INWOLAG?",
			answer:
				"Use the contact form to reach us about partnerships, advocacy, training, legal awareness, research collaboration, or community engagement.",
		},
		{
			question: "Do you provide legal aid services?",
			answer:
				"Yes. Legal aid and access to justice are core parts of INWOLAG's work, especially for Indigenous women facing violence or rights violations.",
		},
		{
			question: "Can I support your research or publications work?",
			answer:
				"Yes. We welcome support for research, documentation, translation, dissemination, and rights-based publication work.",
		},
		{
			question: "Where does INWOLAG work?",
			answer:
				"INWOLAG has worked across 40 districts in all seven provinces of Nepal, especially where Indigenous communities face major rights challenges.",
		},
	],
} as const;

export const INWOLAG_DEFAULTS = {
	siteName: INWOLAG_CONTENT.siteName,
	siteDescription: INWOLAG_CONTENT.siteDescription,
	contactEmail: INWOLAG_CONTENT.contactEmail,
};
