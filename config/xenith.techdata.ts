export const TECH_HUNT_QUESTIONS: Array<{
    id: number;
    type: string;
    question: string;
    answer: string | string[];
    imageUrl: string | null;
}> = [
        //   {
        //     id: 0,
        //     type: "video",
        //     question: "https://youtu.be/IRwcvdc33ZM",
        //     answer: "",
        //     imageUrl: null,
        //   },
        //   {
        //     id: 1,
        //     type: "video",
        //     question: "https://youtu.be/k7FRNeoH9DM",
        //     answer: "",
        //     imageUrl: null,
        //   },
        //   {
        //     id: 2,
        //     type: "video",
        //     question: "https://youtu.be/5gGIlylUabE",
        //     answer: "",
        //     imageUrl: null,
        //   },
        {
            id: 1,
            type: "image",
            question: "Only light reveals truth",
            answer: "Beacon",
            imageUrl: "/xenith-2.0/tech-hunt/Beacon.png",
        },
        {
            id: 2,
            type: "image",
            question: "Only light reveals truth",
            answer: "ORBIT",
            imageUrl: "/xenith-2.0/tech-hunt/ORBIT.png",
        },
        {
            id: 3,
            type: "image",
            question: "Only light reveals truth",
            answer: "Pearl",
            imageUrl: "/xenith-2.0/tech-hunt/Pearl.png",
        },
        {
            id: 4,
            type: "image",
            question: "Only light reveals truth",
            answer: "Prism",
            imageUrl: "/xenith-2.0/tech-hunt/Prism.png",
        },
        {
            id: 5,
            type: "image",
            question: "Only light reveals truth",
            answer: "Torch",
            imageUrl: "/xenith-2.0/tech-hunt/Torch.png",
        },
        {
            id: 6,
            type: "image",
            question: "Only light reveals truth",
            answer: "nether",
            imageUrl: "/xenith-2.0/tech-hunt/nether (mirror image).png",
        },
        {
            id: 7,
            type: "image",
            question: "Only light reveals truth",
            answer: "realm",
            imageUrl: "/xenith-2.0/tech-hunt/realm (mirror image).png",
        },
        {
            id: 8,
            type: "image",
            question: "Only light reveals truth",
            answer: "Vault",
            imageUrl: "/xenith-2.0/tech-hunt/Vault (mirror image).png",
        },
        {
            id: 9,
            type: "hex",
            question:
                "77686174 2072657665616c73 2068696464656e 207061746873 20776974686f7574 20737065616b696e673f (Answer format: 776f7264)",
            answer: "map",
            imageUrl: null,
        },
        {
            id: 10,
            type: "hex",
            question:
                "77686174 2067657473 20776574746572 20746865 206d6f7265 206974 2064726965733f (Answer format: 486578636f6465)",
            answer: "746f77656c",
            imageUrl: null,
        },
        {
            id: 11,
            type: "hex",
            question:
                "77686174 206c6f736573 20697473 2068656164 20696e 20746865206d6f726e696e67 20627574 2067657473 206974 206261636b 206174 206e696768743f (Answer format: 486578636f6465)",
            answer: "70696c6c6f77",
            imageUrl: null,
        },
        {
            id: 12,
            type: "hex",
            question:
                "77686174 20686173 206d616e79 206b657973 20627574 2063616e6e6f74 206f70656e 20612073696e676c65 206c6f636b3f (Answer format: 486578636f6465)",
            answer: "7069616e6f",
            imageUrl: null,
        },
        {
            id: 13,
            type: "image",
            question: "Only light reveals truth",
            answer: "code",
            imageUrl: "/xenith-2.0/tech-hunt/code.png",
        },
        {
            id: 14,
            type: "image",
            question: "Only light reveals truth",
            answer: "WON",
            imageUrl: "/xenith-2.0/tech-hunt/WON.png",
        },
        {
            id: 15,
            type: "image",
            question: "Only light reveals truth",
            answer: "LANTERN",
            imageUrl: "/xenith-2.0/tech-hunt/LANTERN.png",
        },
    ];


export const TECH_HUNT_SEED_DATA = [
    {
        teamName: "Pankaj kumar",
        leaderName: "Pankaj kumar",
        leaderEmail: "pankaj_ua2603cdh92@iitp.ac.in",
        members: [
            {
                name: "Pankaj kumar",
                email: "pankaj_ua2603cdh92@iitp.ac.in"
            },
            {
                name: "Sohan kumar sah",
                email: "Sohan_ua2603aih268@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_PANKAJ_KUMAR_001",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 14
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 12
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 4
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 7
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 13
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 1
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 2
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 3
                }
            ]
        }
    },
    {
        teamName: "Team DoomsDay",
        leaderName: "Satyam kumar",
        leaderEmail: "satyam_24a12res597@iitp.ac.in",
        members: [
            {
                name: "Satyam kumar",
                email: "satyam_24a12res597@iitp.ac.in"
            },
            {
                name: "Sahil kumar",
                email: "sahil_24a12res569@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEAM_DOOMSDAY_002",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 3
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 6
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 11
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 9
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 15
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 10
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 8
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 5
                }
            ]
        }
    },
    {
        teamName: "Cayo Perico",
        leaderName: "Richa priya",
        leaderEmail: "richa_ua2603cdh208@iitp.ac.in",
        members: [
            {
                name: "Richa priya",
                email: "richa_ua2603cdh208@iitp.ac.in"
            },
            {
                name: "Rishabh yadav",
                email: "rishabh_24a12res536@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_CAYO_PERICO_003",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 5
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 13
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 11
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 1
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 6
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 15
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 4
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 14
                }
            ]
        }
    },
    {
        teamName: "Crazy guy's",
        leaderName: "Anshu yadav",
        leaderEmail: "anshu_ua2603cdh27@iitp.ac.in",
        members: [
            {
                name: "Anshu yadav",
                email: "anshu_ua2603cdh27@iitp.ac.in"
            },
            {
                name: "Roshan",
                email: "roshan_ua2603cdh215@iitp.ac.in"
            },
            {
                name: "Nikhil yadav",
                email: "nikhil_ua2604aih58@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_CRAZY_GUY_S_004",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 9
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 7
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 3
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 8
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 10
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 2
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 1
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 12
                }
            ]
        }
    },
    {
        teamName: "Team Cosmic",
        leaderName: "Harsh Patel",
        leaderEmail: "harsh_ua2504aih97@iitp.ac.in",
        members: [
            {
                name: "Harsh Patel",
                email: "harsh_ua2504aih97@iitp.ac.in"
            },
            {
                name: "Sumit Saurav",
                email: "sumit_24a12res1129@iitp.ac.in"
            },
            {
                name: "Khushi Rai",
                email: "khushi_ua2602bbh25@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEAM_COSMIC_005",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 8
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 14
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 13
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 10
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 7
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 12
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 15
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 9
                }
            ]
        }
    },
    {
        teamName: "GPS",
        leaderName: "Rishabh",
        leaderEmail: "rishabh_ua2601bbh51@iitp.ac.in",
        members: [
            {
                name: "Rishabh",
                email: "rishabh_ua2601bbh51@iitp.ac.in"
            },
            {
                name: "MANAS DAHAKE",
                email: "manas_ua2604aih170@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_GPS_006",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 1
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 5
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 2
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 6
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 8
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 9
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 11
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 4
                }
            ]
        }
    },
    {
        teamName: "Vidhayak ji",
        leaderName: "Rishav",
        leaderEmail: "rishav_ua2603aih262@iitp.ac.in",
        members: [
            {
                name: "Rishav",
                email: "rishav_ua2603aih262@iitp.ac.in"
            },
            {
                name: "Aditya",
                email: "aditya_ua2603aih08@iitp.ac.in"
            },
            {
                name: "Rishu",
                email: "rishu_ua2603aih178@iitp.ac.in"
            },
            {
                name: "Aman",
                email: "aman_ua2603cdh18@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_VIDHAYAK_JI_007",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 10
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 4
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 7
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 15
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 2
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 13
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 6
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 11
                }
            ]
        }
    },
    {
        teamName: "The underdogs",
        leaderName: "Abhishek",
        leaderEmail: "abhishek_us2603cdh03@iitp.ac.in",
        members: [
            {
                name: "Abhishek",
                email: "abhishek_us2603cdh03@iitp.ac.in"
            },
            {
                name: "Sakshi Rajput",
                email: "sakshi_ua2503cdh808@iitp.ac.in"
            },
            {
                name: "Tushar kant",
                email: "tushar_ua2603aih211@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_THE_UNDERDOGS_008",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 6
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 2
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 1
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 12
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 3
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 5
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 14
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 13
                }
            ]
        }
    },
    {
        teamName: "Obsedian",
        leaderName: "Sarthak Gupta",
        leaderEmail: "sarthak_ua2604aih200@iitp.ac.in",
        members: [
            {
                name: "Sarthak Gupta",
                email: "sarthak_ua2604aih200@iitp.ac.in"
            },
            {
                name: "Pappu Prasad Mandal",
                email: "pappu_ua2604aih178@iitp.ac.in"
            },
            {
                name: "Shivam Ranjan",
                email: "shivam_ua2603aih193@iitp.ac.in"
            },
            {
                name: "Pushpam Raj Jha",
                email: "pushpam_ua2604cdh45@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_OBSEDIAN_009",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 10
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 9
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 14
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 5
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 4
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 15
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 3
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 8
                }
            ]
        }
    },
    {
        teamName: "Piyush Kumayan",
        leaderName: "Piyush Kumayan",
        leaderEmail: "piyush_ua2604cdh41@iitp.ac.in",
        members: [
            {
                name: "Piyush Kumayan",
                email: "piyush_ua2604cdh41@iitp.ac.in"
            },
            {
                name: "Arjun Kumar",
                email: "arjun_ua2604aih17@iitp.ac.in"
            },
            {
                name: "Jay Kumar",
                email: "jay_ua2603cdh61@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_PIYUSH_KUMAYAN_010",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 4
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 11
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 9
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 3
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 14
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 8
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 12
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 7
                }
            ]
        }
    },
    {
        teamName: "Pragati",
        leaderName: "Siddharth Kumar",
        leaderEmail: "siddharth_ua2603aih199@iitp.ac.in",
        members: [
            {
                name: "Siddharth Kumar",
                email: "siddharth_ua2603aih199@iitp.ac.in"
            },
            {
                name: "Abhijeet Ranjan",
                email: "abhijeet_ua2604aih02@iitp.ac.in"
            },
            {
                name: "Som Nath Jha",
                email: "som_ua2604aih159@iitp.ac.in"
            },
            {
                name: "Hariom kumar",
                email: "Hariom_ua2603cdh256@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_PRAGATI_011",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 7
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 10
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 15
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 13
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 12
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 11
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 5
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 6
                }
            ]
        }
    },
    {
        teamName: "Khushi ki khushi",
        leaderName: "Khushi kumari",
        leaderEmail: "Khushi_24a12res889@iitp.ac.in",
        members: [
            {
                name: "Khushi kumari",
                email: "Khushi_24a12res889@iitp.ac.in"
            },
            {
                name: "Khushi singh",
                email: "khushi_24a12res001@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_KHUSHI_KI_KHUSHI_012",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 2
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 8
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 6
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 4
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 11
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 14
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 9
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 1
                }
            ]
        }
    },
    {
        teamName: "Abarakadabara",
        leaderName: "Shuruti patel",
        leaderEmail: "shruti_24a12res1100@iitp.ac.in",
        members: [
            {
                name: "Shuruti patel",
                email: "shruti_24a12res1100@iitp.ac.in"
            },
            {
                name: "Payal singh",
                email: "payal_24a11res917@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_ABARAKADABARA_013",
            levels: [
                {
                    level: 1,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 5
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 3
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 12
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 2
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 1
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 7
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 10
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 15
                }
            ]
        }
    },
    {
        teamName: "Qyron",
        leaderName: "Divya",
        leaderEmail: "divya_24a12res915@iitp.ac.in",
        members: [
            {
                name: "Divya",
                email: "divya_24a12res915@iitp.ac.in"
            },
            {
                name: "Srija",
                email: "srija_24a11res88@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_QYRON_014",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 13
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 15
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 8
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 12
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 4
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 1
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 6
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 11
                }
            ]
        }
    },
    {
        teamName: "Litti chokha",
        leaderName: "Anshika",
        leaderEmail: "anshika_ua2603aih126@iitp.ac.in",
        members: [
            {
                name: "Anshika",
                email: "anshika_ua2603aih126@iitp.ac.in"
            },
            {
                name: "Samriddhi",
                email: "samriddhi_ua2603cdh.298@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_LITTI_CHOKHA_015",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 7
                },
                {
                    level: 2,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 13
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 9
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 14
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 5
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 3
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 10
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 2
                }
            ]
        }
    },
    {
        teamName: "Warriors",
        leaderName: "Prachi Mishra",
        leaderEmail: "prachi_24a12res1004@iitp.ac.in",
        members: [
            {
                name: "Prachi Mishra",
                email: "prachi_24a12res1004@iitp.ac.in"
            },
            {
                name: "Aakriti",
                email: "akriti_ua2603aih263@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_WARRIORS_016",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 11
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 8
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 7
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 14
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 1
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 6
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 13
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 3
                }
            ]
        }
    },
    {
        teamName: "Mishti Doi",
        leaderName: "Swastika Das",
        leaderEmail: "swastika_ua2603aih208@iitp.ac.in",
        members: [
            {
                name: "Swastika Das",
                email: "swastika_ua2603aih208@iitp.ac.in"
            },
            {
                name: "Sonu Kumar",
                email: "sonu_ua2603aih90@iitp.ac.in"
            },
            {
                name: "Dhrubajyoti Chakraborty",
                email: "dhrubajyoti_ua2604cdh24@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_MISHTI_DOI_017",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 12
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 5
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 15
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 13
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 9
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 4
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 2
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 10
                }
            ]
        }
    },
    {
        teamName: "Shreya raj",
        leaderName: "Kajal Kushwaha",
        leaderEmail: "kajal_ua2603cdh65@iitp.ac.in",
        members: [
            {
                name: "Kajal Kushwaha",
                email: "kajal_ua2603cdh65@iitp.ac.in"
            },
            {
                name: "Shreya raj",
                email: "shreya_ua2601bbh83@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SHREYA_RAJ_018",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 8
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 6
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 1
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 10
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 14
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 3
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 9
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 5
                }
            ]
        }
    },
    {
        teamName: "KRRF",
        leaderName: "Rupali",
        leaderEmail: "rupali_24a12res562@iitp.ac.in",
        members: [
            {
                name: "Rupali",
                email: "rupali_24a12res562@iitp.ac.in"
            },
            {
                name: "Khushi",
                email: "khushi_ua2603cdh181@iitp.ac.in"
            },
            {
                name: "Falak Naaz",
                email: "falak_24a12res246@iitp.ac.in"
            },
            {
                name: "Riya deo",
                email: "riya_2311res53@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_KRRF_019",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 15
                },
                {
                    level: 2,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 11
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 4
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 2
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 7
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 9
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 12
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 13
                }
            ]
        }
    },
    {
        teamName: "Teen Taitans Go",
        leaderName: "Pratishtha birla",
        leaderEmail: "pratishtha_ua2504cdh43@iitp.ac.in",
        members: [
            {
                name: "Pratishtha birla",
                email: "pratishtha_ua2504cdh43@iitp.ac.in"
            },
            {
                name: "Kanishk Ashish dubay",
                email: "Kanishk_ua2504cdg243@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEEN_TAITANS_GO_020",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 1
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 4
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 10
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 3
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 8
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 12
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 7
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 2
                }
            ]
        }
    },
    {
        teamName: "Mirzapur",
        leaderName: "Stuti",
        leaderEmail: "stuti_2603cdh235@iitp.ac.in",
        members: [
            {
                name: "Stuti",
                email: "stuti_2603cdh235@iitp.ac.in"
            },
            {
                name: "Artika kunari",
                email: "artika_ua2603cdh158@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_MIRZAPUR_021",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 6
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 14
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 5
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 11
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 3
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 2
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 15
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 4
                }
            ]
        }
    },
    {
        teamName: "sage hunters",
        leaderName: "Sayan Gain",
        leaderEmail: "Sayan_25s12res152@iitp.ac.in",
        members: [
            {
                name: "Sayan Gain",
                email: "Sayan_25s12res152@iitp.ac.in"
            },
            {
                name: "Satyam kumar",
                email: "Satyam_25s12res149@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SAGE_HUNTERS_022",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 13
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 9
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 5
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 15
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 11
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 6
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 8
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 10
                }
            ]
        }
    },
    {
        teamName: "idiots",
        leaderName: "Arnab pradhan",
        leaderEmail: "Arnab_25s12res49@iitp.ac.in",
        members: [
            {
                name: "Arnab pradhan",
                email: "Arnab_25s12res49@iitp.ac.in"
            },
            {
                name: "Muskan Kumari",
                email: "Muskan_25s12res107@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_IDIOTS_023",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 4
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 1
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 14
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 7
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 12
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 5
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 13
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 11
                }
            ]
        }
    },
    {
        teamName: "#panchayat",
        leaderName: "Snigdha",
        leaderEmail: "snigdha_ua2603cdh232@iitp.ac.in",
        members: [
            {
                name: "Snigdha",
                email: "snigdha_ua2603cdh232@iitp.ac.in"
            },
            {
                name: "Akriti Kumari",
                email: "akriti_ua2603cdh149@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_PANCHAYAT_024",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 9
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 2
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 3
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 1
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 10
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 8
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 14
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 7
                }
            ]
        }
    },
    {
        teamName: "Deepsr",
        leaderName: "Deepali Kumari",
        leaderEmail: "deepali_24a12res222@iitp.ac.in",
        members: [
            {
                name: "Deepali Kumari",
                email: "deepali_24a12res222@iitp.ac.in"
            },
            {
                name: "Shital Kumari",
                email: "shital_24a12res629@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_DEEPSR_025",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 15
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 1
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 5
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 12
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 13
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 14
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 4
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 6
                }
            ]
        }
    },
    {
        teamName: "Baazigar",
        leaderName: "Nakul",
        leaderEmail: "nakul_ua2603aih63@iitp.ac.in",
        members: [
            {
                name: "Nakul",
                email: "nakul_ua2603aih63@iitp.ac.in"
            },
            {
                name: "Dhruv Soni",
                email: "dhruv_ua2603aih34@iitp.ac.in"
            },
            {
                name: "Syan dev",
                email: "syan_ua2604cdh53@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_BAAZIGAR_026",
            levels: [
                {
                    level: 1,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 6
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 10
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 12
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 8
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 9
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 11
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 3
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 15
                }
            ]
        }
    },
    {
        teamName: "Kajrare",
        leaderName: "Supriya Yadav",
        leaderEmail: "supriya_ua2604aih163@iitp.ac.in",
        members: [
            {
                name: "Supriya Yadav",
                email: "supriya_ua2604aih163@iitp.ac.in"
            },
            {
                name: "Bhawani Kumari",
                email: "bhawani_ua2603cdh255@iitp.ac.in"
            },
            {
                name: "Nakshatra Sathish",
                email: "nakshatra_ua2604aih54@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_KAJRARE_027",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 7
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 4
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 13
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 9
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 2
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 6
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 11
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 1
                }
            ]
        }
    },
    {
        teamName: "Titan",
        leaderName: "Warshajha",
        leaderEmail: "warsha_24a12res1167@iitp.ac.in",
        members: [
            {
                name: "Warshajha",
                email: "warsha_24a12res1167@iitp.ac.in"
            },
            {
                name: "Deepanshu pal",
                email: "deepanshu_24a12res908@iitp.ac.in"
            },
            {
                name: "Nikhil arya",
                email: "nikhil_24a12res989@iitp.ac.in"
            },
            {
                name: "muskan kumari",
                email: "muskan_24a12res387@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TITAN_028",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 12
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 15
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 2
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 14
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 5
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 7
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 3
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 8
                }
            ]
        }
    },
    {
        teamName: "Balancers",
        leaderName: "Atishay Jain",
        leaderEmail: "atishay_24a12res160@iitp.ac.in",
        members: [
            {
                name: "Atishay Jain",
                email: "atishay_24a12res160@iitp.ac.in"
            },
            {
                name: "Khushi yadav",
                email: "khushi_ua2603cdh181@iitp.ac.in"
            },
            {
                name: "Tanushree pathak",
                email: "tanu_ua2603aih98@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_BALANCERS_029",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 2
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 3
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 10
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 8
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 6
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 13
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 11
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 12
                }
            ]
        }
    },
    {
        teamName: "Surajmukhi🌻🌻",
        leaderName: "Prachi",
        leaderEmail: "prachi_24a12res441@iitp.ac.in",
        members: [
            {
                name: "Prachi",
                email: "prachi_24a12res441@iitp.ac.in"
            },
            {
                name: "Jahanaksh",
                email: "jahanaksha_24a12res249@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SURAJMUKHI_030",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 14
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 1
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 4
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 15
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 5
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 10
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 7
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 9
                }
            ]
        }
    },
    {
        teamName: "Chilli Flakes",
        leaderName: "BHUMIKA MONDAL",
        leaderEmail: "bhumika_ua2604cdh80@iitp.ac.in",
        members: [
            {
                name: "BHUMIKA MONDAL",
                email: "bhumika_ua2604cdh80@iitp.ac.in"
            },
            {
                name: "Meghbalika Adak",
                email: "meghbalika_ua2604aih131@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_CHILLI_FLAKES_031",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 11
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 9
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 1
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 6
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 15
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 10
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 5
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 13
                }
            ]
        }
    },
    {
        teamName: "BOSCO",
        leaderName: "Sampat Achary",
        leaderEmail: "j_24ares293@iitp.ac.in",
        members: [
            {
                name: "Sampat Achary",
                email: "j_24ares293@iitp.ac.in"
            },
            {
                name: "Shibam jha",
                email: "shivam_us2603cdh91@iitp.ac.in"
            },
            {
                name: "Roopam",
                email: ""
            }
        ],
        route: {
            routeCode: "ROUTE_BOSCO_032",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 12
                },
                {
                    level: 2,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 9
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 3
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 2
                },
                {
                    level: 5,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 7
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 8
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 4
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 14
                }
            ]
        }
    },
    {
        teamName: "Team Army",
        leaderName: "anuj rajera",
        leaderEmail: "anuj_ua2603aih129@iitp.ac.in",
        members: [
            {
                name: "anuj rajera",
                email: "anuj_ua2603aih129@iitp.ac.in"
            },
            {
                name: "Piyush Raj",
                email: "piyush_ua2603aih68@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEAM_ARMY_033",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 15
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 12
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 2
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 1
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 11
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 4
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 10
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 7
                }
            ]
        }
    },
    {
        teamName: "SheCoders",
        leaderName: "Sakshi",
        leaderEmail: "sakshi_24a12res1205@iitp.ac.in",
        members: [
            {
                name: "Sakshi",
                email: "sakshi_24a12res1205@iitp.ac.in"
            },
            {
                name: "Laibah Naushin",
                email: "laibah_24a12res347@iitp.ac.in"
            },
            {
                name: "Shreya",
                email: "shreya_24a12res1210@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SHECODERS_034",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 14
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 13
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 8
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 10
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 3
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 15
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 6
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 5
                }
            ]
        }
    },
    {
        teamName: "Axiom",
        leaderName: "Antra Priyadarshini",
        leaderEmail: "antra_ua2503cdh63@iitp.ac.in",
        members: [
            {
                name: "Antra Priyadarshini",
                email: "antra_ua2503cdh63@iitp.ac.in"
            },
            {
                name: "Anurag",
                email: "anurag_ua2604aih15@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_AXIOM_035",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 3
                },
                {
                    level: 2,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 11
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 6
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 4
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 13
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 12
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 1
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 2
                }
            ]
        }
    },
    {
        teamName: "Wanshika",
        leaderName: "Wanshika",
        leaderEmail: "wanshika_24a12res780@iitp.ac.in",
        members: [
            {
                name: "Wanshika",
                email: "wanshika_24a12res780@iitp.ac.in"
            },
            {
                name: "Archana",
                email: "archana_12res128@iitp.ac.in"
            },
            {
                name: "Jassi Sinha",
                email: "jassisinha_12res234@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_WANSHIKA_036",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 1
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 5
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 10
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 7
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 15
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 9
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 14
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 8
                }
            ]
        }
    },
    {
        teamName: "Momo",
        leaderName: "Sukanya Gupta",
        leaderEmail: "sukanya_ua2603aih93@iitp.ac.in",
        members: [
            {
                name: "Sukanya Gupta",
                email: "sukanya_ua2603aih93@iitp.ac.in"
            },
            {
                name: "Shivani kumari",
                email: "shivani_ua2603aih232@iitp.ac.in"
            },
            {
                name: "Kanak Kumari",
                email: "kanak_ua2604cdh87@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_MOMO_037",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 2
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 8
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 12
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 3
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 9
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 4
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 13
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 14
                }
            ]
        }
    },
    {
        teamName: "Jack Sparrow",
        leaderName: "Anish Banerjee",
        leaderEmail: "anish_ua2604cdh09@iitp.ac.in",
        members: [
            {
                name: "Anish Banerjee",
                email: "anish_ua2604cdh09@iitp.ac.in"
            },
            {
                name: "Vedant Anil Deshmukh",
                email: "vedant_ua2604aih91@iitp.ac.in"
            },
            {
                name: "Nikhil Kumar Jaiswal",
                email: "nikhil_ua2604cdh39@iitp.ac.in"
            },
            {
                name: "Sk Adil",
                email: "sk_ua2603cdh275@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_JACK_SPARROW_038",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 9
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 7
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 11
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 6
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 14
                },
                {
                    level: 6,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 1
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 5
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 3
                }
            ]
        }
    },
    {
        teamName: "Offensive Skylark",
        leaderName: "Ayushi gosh",
        leaderEmail: "ayushi_us2604cdh13@iitp.ac.in",
        members: [
            {
                name: "Ayushi gosh",
                email: "ayushi_us2604cdh13@iitp.ac.in"
            },
            {
                name: "kumarisanjeetamisra@gmail.com",
                email: "sanjeeta_ua2603cdh109@iitp.ac.in"
            },
            {
                name: "Aarohi",
                email: "aarohi_us2604aih01@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_OFFENSIVE_SKYLARK_039",
            levels: [
                {
                    level: 1,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 4
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 10
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 7
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 5
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 6
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 11
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 15
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 12
                }
            ]
        }
    },
    {
        teamName: "Kayyyy",
        leaderName: "Kanak Kumari",
        leaderEmail: "kanak_25s12res86@iitp.ac.in",
        members: [
            {
                name: "Kanak Kumari",
                email: "kanak_25s12res86@iitp.ac.in"
            },
            {
                name: "Tripti",
                email: "tripti_25s12res179@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_KAYYYY_040",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 8
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 10
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 14
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 13
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 4
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 2
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 12
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 1
                }
            ]
        }
    },
    {
        teamName: "BeatXP",
        leaderName: "Rajeev Ranjan Kumar",
        leaderEmail: "rajeev_25s12res127@iitp.ac.in",
        members: [
            {
                name: "Rajeev Ranjan Kumar",
                email: "rajeev_25s12res127@iitp.ac.in"
            },
            {
                name: "Abhishek Raj",
                email: "abhishek_25s12res09@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_BEATXP_041",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 11
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 2
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 13
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 15
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 8
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 7
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 5
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 9
                }
            ]
        }
    },
    {
        teamName: "Ujjawal Tiwari",
        leaderName: "Ujjawal tiwari",
        leaderEmail: "ujjawal_24a12res735@iitp.ac.in",
        members: [
            {
                name: "Ujjawal tiwari",
                email: "ujjawal_24a12res735@iitp.ac.in"
            },
            {
                name: "Ambuj tiwari",
                email: "ambuj_24a12res81@iitp.ac.in"
            },
            {
                name: "Amit sikdar",
                email: "amit_24a12res83@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_UJJAWAL_TIWARI_042",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 3
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 6
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 8
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 11
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 1
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 12
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 15
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 4
                }
            ]
        }
    },
    {
        teamName: "Tufani",
        leaderName: "Tuhin",
        leaderEmail: "tuhin_25s12res180@iitp.ac.in",
        members: [
            {
                name: "Tuhin",
                email: "tuhin_25s12res180@iitp.ac.in"
            },
            {
                name: "Ankit Kumar Singh",
                email: "ankit_25s12res36@iitp.ac.in"
            },
            {
                name: "Ravindra Patel",
                email: "ravindra_25s12res134@iitp.ac.in"
            },
            {
                name: "Amrit raj",
                email: "amrit_25s12res26@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TUFANI_043",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 13
                },
                {
                    level: 2,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 7
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 6
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 5
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 14
                },
                {
                    level: 6,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 3
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 9
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 10
                }
            ]
        }
    },
    {
        teamName: "Suyash Shakya",
        leaderName: "Suyash Shakya",
        leaderEmail: "suyash_24a12res@iitp.ac.in",
        members: [
            {
                name: "Suyash Shakya",
                email: "suyash_24a12res@iitp.ac.in"
            },
            {
                name: "Siddhant Verma",
                email: "siddhant_24a12res671@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SUYASH_SHAKYA_044",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 5
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 15
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 9
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 4
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 2
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 6
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 7
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 8
                }
            ]
        }
    },
    {
        teamName: "PawnStars",
        leaderName: "Jyotiraditya Chakraborty",
        leaderEmail: "jyotiraditya_ua2603aih47@iitp.ac.in",
        members: [
            {
                name: "Jyotiraditya Chakraborty",
                email: "jyotiraditya_ua2603aih47@iitp.ac.in"
            },
            {
                name: "Uday Dubey",
                email: "uday_ua2503cdh553@iitp.ac.in"
            },
            {
                name: "Aditya Sharma",
                email: "aditya_ua2504cdh14@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_PAWNSTARS_045",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 2
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 3
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 10
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 11
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 12
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 14
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 1
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 13
                }
            ]
        }
    },
    {
        teamName: "STELLER",
        leaderName: "RAHUL Kumar Singh",
        leaderEmail: "rahul_24a12res488@iitp.ac.in",
        members: [
            {
                name: "RAHUL Kumar Singh",
                email: "rahul_24a12res488@iitp.ac.in"
            },
            {
                name: "Rishu Singh",
                email: "rishu_24a12res541@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_STELLER_046",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 1
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 14
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 3
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 5
                },
                {
                    level: 5,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 4
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 11
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 10
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 9
                }
            ]
        }
    },
    {
        teamName: "SoloDefender",
        leaderName: "Saifur Rahman",
        leaderEmail: "saifur_24a12res573@iitp.ac.in",
        members: [
            {
                name: "Saifur Rahman",
                email: "saifur_24a12res573@iitp.ac.in"
            },
            {
                name: "Sumit Kumar",
                email: "sumit_24a12res714@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SOLODEFENDER_047",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 6
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 13
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 2
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 7
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 12
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 10
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 8
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 15
                }
            ]
        }
    },
    {
        teamName: "GOAT",
        leaderName: "PRANABH shahi",
        leaderEmail: "pranabh_ua2603aih168@iitp.ac.in",
        members: [
            {
                name: "PRANABH shahi",
                email: "pranabh_ua2603aih168@iitp.ac.in"
            },
            {
                name: "Manav Kumar Jha",
                email: "manav_ua2603cdh287@iitp.ac.in"
            },
            {
                name: "Uttam",
                email: "uttam_ua2603aih251@iitp.ac.in"
            },
            {
                name: "Anand",
                email: "anand_ua2603aih12@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_GOAT_048",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 14
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 12
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 7
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 1
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 15
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 4
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 13
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 3
                }
            ]
        }
    },
    {
        teamName: "Panchayat",
        leaderName: "Ananya Anand",
        leaderEmail: "ananya_ua2604aih167@iitp.ac.in",
        members: [
            {
                name: "Ananya Anand",
                email: "ananya_ua2604aih167@iitp.ac.in"
            },
            {
                name: "Nandani Sarraf",
                email: "nandani_ua2603aih244@iitp.ac.in"
            },
            {
                name: "Stuti",
                email: "stuti_ua2603cdh235@iitp.ac.in"
            },
            {
                name: "Shreya shree",
                email: "shreya_ua2603cdh261@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_PANCHAYAT_049",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 12
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 3
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 9
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 8
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 11
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 5
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 2
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 6
                }
            ]
        }
    },
    {
        teamName: "Geminial",
        leaderName: "Arijit Mandal",
        leaderEmail: "arijit_us2604aih10@iitp.ac.in",
        members: [
            {
                name: "Arijit Mandal",
                email: "arijit_us2604aih10@iitp.ac.in"
            },
            {
                name: "Prince Bhadra",
                email: "prince_us2603aih35@iitp.ac.in"
            },
            {
                name: "Mainak Biswas",
                email: "mainak_us2603cdh31@iitp.ac.in"
            },
            {
                name: "Prithwiraj BISWAS",
                email: "prithwiraj_us2604aih35@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_GEMINIAL_050",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 4
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 1
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 15
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 6
                },
                {
                    level: 5,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 10
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 13
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 8
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 11
                }
            ]
        }
    },
    {
        teamName: "Avengers",
        leaderName: "Sajal Sharma",
        leaderEmail: "sajal_ua2603cdh104@iitp.ac.in",
        members: [
            {
                name: "Sajal Sharma",
                email: "sajal_ua2603cdh104@iitp.ac.in"
            },
            {
                name: "Adharv Shankar",
                email: "adharv_ua2604aih185@iitp.ac.in"
            },
            {
                name: "Karan Jangir",
                email: "karan_ua2604cdh88@iitp.ac.in"
            },
            {
                name: "Rahul Verma",
                email: "rahul_ua2603aih173@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_AVENGERS_051",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 3
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 14
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 4
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 10
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 5
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 2
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 9
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 7
                }
            ]
        }
    },
    {
        teamName: "AROICE",
        leaderName: "Aryan Jangra",
        leaderEmail: "aryan_24a12res874@iitp.ac.in",
        members: [
            {
                name: "Aryan Jangra",
                email: "aryan_24a12res874@iitp.ac.in"
            },
            {
                name: "Raghav Chauhan",
                email: "raghav_24a12res486@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_AROICE_052",
            levels: [
                {
                    level: 1,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 1
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 6
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 5
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 11
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 14
                },
                {
                    level: 6,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 7
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 2
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 15
                }
            ]
        }
    },
    {
        teamName: "Venomous",
        leaderName: "Aarya Pharwa",
        leaderEmail: "aarya_ua2603cdh143@iitp.ac.in",
        members: [
            {
                name: "Aarya Pharwa",
                email: "aarya_ua2603cdh143@iitp.ac.in"
            },
            {
                name: "Lucky",
                email: "lucky_ua2603aih228@iitp.ac.in"
            },
            {
                name: "Madan",
                email: "madan_ua2603cdh186@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_VENOMOUS_053",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 10
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 6
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 12
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 9
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 8
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 5
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 3
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 13
                }
            ]
        }
    },
    {
        teamName: "Do kayru ke detectives",
        leaderName: "Shivam",
        leaderEmail: "shivam_ua2503cdh566@iitp.ac.in",
        members: [
            {
                name: "Shivam",
                email: "shivam_ua2503cdh566@iitp.ac.in"
            },
            {
                name: "Shivam",
                email: "shivam_ua2503cdh566@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_DO_KAYRU_KE_DETECTIVES_054",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 8
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 7
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 2
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 13
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 9
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 14
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 4
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 1
                }
            ]
        }
    },
    {
        teamName: "Pseudo IITian",
        leaderName: "Rishav Sinha",
        leaderEmail: "rishav_ua2604aih148@iitp.ac.in",
        members: [
            {
                name: "Rishav Sinha",
                email: "rishav_ua2604aih148@iitp.ac.in"
            },
            {
                name: "Shashi Ranjan",
                email: "shashi_ua2604cdh103@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_PSEUDO_IITIAN_055",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 10
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 12
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 15
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 14
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 13
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 3
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 11
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 5
                }
            ]
        }
    },
    {
        teamName: "Titan",
        leaderName: "Deepanshu pal",
        leaderEmail: "deepanshu_24a12res908@iitp.ac.in",
        members: [
            {
                name: "Deepanshu pal",
                email: "deepanshu_24a12res908@iitp.ac.in"
            },
            {
                name: "Warshajha",
                email: "warsha_24a12res1167@iitp.ac.in"
            },
            {
                name: "Nikhil arya",
                email: "nikhil_24a12res989@iitp.ac.in"
            },
            {
                name: "Muskan kumari",
                email: "muskan_24a12res387@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TITAN_056",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 15
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 11
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 6
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 12
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 4
                },
                {
                    level: 6,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 1
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 7
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 8
                }
            ]
        }
    },
    {
        teamName: "Hunter king",
        leaderName: "Anant Mishra",
        leaderEmail: "anant_ua2603cdh153@iitp.ac.in",
        members: [
            {
                name: "Anant Mishra",
                email: "anant_ua2603cdh153@iitp.ac.in"
            },
            {
                name: "Arpit yadav",
                email: "arpit_ua2602bbh52@iitp.ac.in"
            },
            {
                name: "Yuvraj Chauhan",
                email: "yuvraj_us2603cdh78@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_HUNTER_KING_057",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 7
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 8
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 14
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 9
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 6
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 10
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 4
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 2
                }
            ]
        }
    },
    {
        teamName: "Code Hashira",
        leaderName: "Sushant Saankar",
        leaderEmail: "sushant_24a12res720@iitp.ac.in",
        members: [
            {
                name: "Sushant Saankar",
                email: "sushant_24a12res720@iitp.ac.in"
            },
            {
                name: "Sumit kumar",
                email: "sumit_24a12res713@iitp.ac.in"
            },
            {
                name: "Sahil kumar",
                email: "mohd_24a12res380@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_CODE_HASHIRA_058",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 5
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 2
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 13
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 3
                },
                {
                    level: 5,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 1
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 9
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 15
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 12
                }
            ]
        }
    },
    {
        teamName: "Treasure hunt",
        leaderName: "Anuj kumar Patel",
        leaderEmail: "anuj_us2603cdh17@iitp.ac.in",
        members: [
            {
                name: "Anuj kumar Patel",
                email: "anuj_us2603cdh17@iitp.ac.in"
            },
            {
                name: "Aryan maurya",
                email: "aryan_us2603cdh19@iitp.ac.in"
            },
            {
                name: "Dhristiman",
                email: "dhritisman_us2603cdh24@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TREASURE_HUNT_059",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 9
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 10
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 11
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 2
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 8
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 12
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 14
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 4
                }
            ]
        }
    },
    {
        teamName: "Gryffindor",
        leaderName: "Himanshu",
        leaderEmail: "himanshu_ua2503cdh135@iitp.ac.in",
        members: [
            {
                name: "Himanshu",
                email: "himanshu_ua2503cdh135@iitp.ac.in"
            },
            {
                name: "Shubham Shree",
                email: "shubham_ua2503cdh301@iitp.ac.in"
            },
            {
                name: "Divyanshu",
                email: "divyanshu_ua2504aih87@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_GRYFFINDOR_060",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 13
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 11
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 3
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 1
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 7
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 15
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 5
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 6
                }
            ]
        }
    },
    {
        teamName: "Team Rocket",
        leaderName: "Manish kumar",
        leaderEmail: "manish_ua2604cdh35@iitp.ac.in",
        members: [
            {
                name: "Manish kumar",
                email: "manish_ua2604cdh35@iitp.ac.in"
            },
            {
                name: "Besh pratap singh",
                email: "besh_ua2604aih27@iitp.ac.in"
            },
            {
                name: "Aman kumar",
                email: "aman_ua2603cdh16@iitp.ac.in"
            },
            {
                name: "Naman Mishra",
                email: "naman_ua2604aih55@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEAM_ROCKET_061",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 6
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 5
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 4
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 3
                },
                {
                    level: 5,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 2
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 8
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 13
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 15
                }
            ]
        }
    },
    {
        teamName: "Mirzapur",
        leaderName: "Saanvi Prasad",
        leaderEmail: "saanvi_ua2604aih72@iitp.ac.in",
        members: [
            {
                name: "Saanvi Prasad",
                email: "saanvi_ua2604aih72@iitp.ac.in"
            },
            {
                name: "Snigdha Prabha",
                email: "snigdha_ua2603cdh232@iitp.ac.in"
            },
            {
                name: "Akriti kumari",
                email: "akriti_ua2603cdh149@iitp.ac.in"
            },
            {
                name: "Artika kumari",
                email: "artika_ua2603cdj158@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_MIRZAPUR_062",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 3
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 1
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 14
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 9
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 12
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 7
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 11
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 10
                }
            ]
        }
    },
    {
        teamName: "Unemployed Dectechtives",
        leaderName: "Alok Raj",
        leaderEmail: "alok_ua2603aih250@iitp.ac.in",
        members: [
            {
                name: "Alok Raj",
                email: "alok_ua2603aih250@iitp.ac.in"
            },
            {
                name: "Md Sharjeel",
                email: "mdsharjeel_ua2604cdh37@iitp.ac.in"
            },
            {
                name: "Jashika Raj",
                email: "Jashika_ua2603aih227@iitp.ac.in"
            },
            {
                name: "Sweta Guchait",
                email: "sweta_ua2603cdh241@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_UNEMPLOYED_DECTECHTIVES_063",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 7
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 15
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 9
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 5
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 10
                },
                {
                    level: 6,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 13
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 12
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 6
                }
            ]
        }
    },
    {
        teamName: "The Cypher Syndicate",
        leaderName: "Aryan Kawathe",
        leaderEmail: "kawathe_ua2603cdh180@iitp.ac.in",
        members: [
            {
                name: "Aryan Kawathe",
                email: "kawathe_ua2603cdh180@iitp.ac.in"
            },
            {
                name: "Buddhabhushan Mohod",
                email: "buddhabhushan_ua2603cdh167@iitp.ac.in"
            },
            {
                name: "Gourav",
                email: "gourav_ua2603aih39@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_THE_CYPHER_SYNDICATE_064",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 11
                },
                {
                    level: 2,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 4
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 8
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 10
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 9
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 1
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 2
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 14
                }
            ]
        }
    },
    {
        teamName: "THE GOLDEN EAGLE",
        leaderName: "Madhav Raj",
        leaderEmail: "madhav_us2603cdh30@iitp.ac.in",
        members: [
            {
                name: "Madhav Raj",
                email: "madhav_us2603cdh30@iitp.ac.in"
            },
            {
                name: "Ashish Kumar Pandey",
                email: "ashish_us2603cdh20@iitp.ac.in"
            },
            {
                name: "Md Kashif Ajmal",
                email: "md_us2603cdh34@iitp.ac.in"
            },
            {
                name: "Amarjit kumar",
                email: "amarjit_us2604aih45@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_THE_GOLDEN_EAGLE_065",
            levels: [
                {
                    level: 1,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 5
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 15
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 8
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 4
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 2
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 3
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 6
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 12
                }
            ]
        }
    },
    {
        teamName: "Anuj Kumar",
        leaderName: "Anuj Kumar",
        leaderEmail: "anand_ua2601bbh30@iitp.ac.in",
        members: [
            {
                name: "Anuj Kumar",
                email: "anand_ua2601bbh30@iitp.ac.in"
            },
            {
                name: "Anuj Kumar",
                email: "ua2603cdh30@iitp.ac.in"
            },
            {
                name: "Anuj Kumar",
                email: ""
            },
            {
                name: "Anuj Kumar",
                email: ""
            }
        ],
        route: {
            routeCode: "ROUTE_ANUJ_KUMAR_066",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 11
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 3
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 8
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 13
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 7
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 14
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 1
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 2
                }
            ]
        }
    },
    {
        teamName: "SkipperX",
        leaderName: "Aditya Raj",
        leaderEmail: "aditya_ua2603cdh12@iitp.ac.in",
        members: [
            {
                name: "Aditya Raj",
                email: "aditya_ua2603cdh12@iitp.ac.in"
            },
            {
                name: "Prashant Yadav",
                email: "prashant_ua2603cdh200@iitp.ac.in"
            },
            {
                name: "Indrajeet Kumar",
                email: "indrajeet_ua2603cdh59@iitp.ac.in"
            },
            {
                name: "Riddhi Patel",
                email: "riddhi_ua2602bbh35@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SKIPPERX_067",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 4
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 14
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 1
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 6
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 5
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 13
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 7
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 11
                }
            ]
        }
    },
    {
        teamName: "Vaibhav Jamge",
        leaderName: "Vaibhav Jamge",
        leaderEmail: "vaibhav_ua2601bbh27@iitp.ac.in",
        members: [
            {
                name: "Vaibhav Jamge",
                email: "vaibhav_ua2601bbh27@iitp.ac.in"
            },
            {
                name: "Aryan Dahich",
                email: "aryan_ua2603cdh33@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_VAIBHAV_JAMGE_068",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 12
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 13
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 6
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 15
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 3
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 14
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 9
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 10
                }
            ]
        }
    },
    {
        teamName: "Jagga jasoos",
        leaderName: "Kamal Kishor",
        leaderEmail: "kamal_ua2603cdh66@iitp.ac.in",
        members: [
            {
                name: "Kamal Kishor",
                email: "kamal_ua2603cdh66@iitp.ac.in"
            },
            {
                name: "Krish Kumar",
                email: "krish_ua2603aih155@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_JAGGA_JASOOS_069",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 9
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 4
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 12
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 2
                },
                {
                    level: 5,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 15
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 5
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 1
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 7
                }
            ]
        }
    },
    {
        teamName: "Kajal Kumari",
        leaderName: "kajal kumari",
        leaderEmail: "kajal_ua2603cdh64@iitp.ac.in",
        members: [
            {
                name: "kajal kumari",
                email: "kajal_ua2603cdh64@iitp.ac.in"
            },
            {
                name: "nisha kumari",
                email: "nisha_ua2603cdh88@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_KAJAL_KUMARI_070",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 10
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 5
                },
                {
                    level: 3,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 7
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 11
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 12
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 8
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 15
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 3
                }
            ]
        }
    },
    {
        teamName: "Celestial minds",
        leaderName: "Ashish Ranjan",
        leaderEmail: "anuj_ua2603aih235@iitp.ac.in",
        members: [
            {
                name: "Ashish Ranjan",
                email: "anuj_ua2603aih235@iitp.ac.in"
            },
            {
                name: "Ayush Raj",
                email: "ayush_ua2604aih26@iitp.ac.in"
            },
            {
                name: "Aniket Raj",
                email: "aniket_ua2603cdh22@iitp.ac.in"
            },
            {
                name: "Shruti",
                email: "shruti_ua2603cdh230@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_CELESTIAL_MINDS_071",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 8
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 4
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 11
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 14
                },
                {
                    level: 5,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 10
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 9
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 13
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 1
                }
            ]
        }
    },
    {
        teamName: "Team IQn't",
        leaderName: "Anshuman Shandilya",
        leaderEmail: "anshuman_ua2603cdh28@iitp.ac.in",
        members: [
            {
                name: "Anshuman Shandilya",
                email: "anshuman_ua2603cdh28@iitp.ac.in"
            },
            {
                name: "Krishna Bhardwaj",
                email: "krishna_ua2603cdh70@iitp.ac.in"
            },
            {
                name: "Arpit Raj Upadhyay",
                email: "arpit_ua2603aih133@iitp.ac.in"
            },
            {
                name: "Divyanshu Utpal",
                email: "divyanshu_ua2603cdh53@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEAM_IQN_T_072",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 2
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 12
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 1
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 9
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 6
                },
                {
                    level: 6,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 4
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 14
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 15
                }
            ]
        }
    },
    {
        teamName: "TREASURE TITAN",
        leaderName: "KARAN SINGH",
        leaderEmail: "karan_ua2603aih264@iitp.ac.in",
        members: [
            {
                name: "KARAN SINGH",
                email: "karan_ua2603aih264@iitp.ac.in"
            },
            {
                name: "Madan Kumar",
                email: "madan_ua2603cdh186@iitp.ac.in"
            },
            {
                name: "Neeraj Gupta",
                email: "neeraj_ua2603cdh195@iitp.ac.in"
            },
            {
                name: "Dheeraj pratap singh",
                email: "dheeraj_ua2603aih32@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TREASURE_TITAN_073",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 13
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 7
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 10
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 11
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 3
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 2
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 6
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 5
                }
            ]
        }
    },
    {
        teamName: "Team Khalnaayak",
        leaderName: "Pankaj Soni",
        leaderEmail: "pankaj_ua2603aih67@iitp.ac.in",
        members: [
            {
                name: "Pankaj Soni",
                email: "pankaj_ua2603aih67@iitp.ac.in"
            },
            {
                name: "Tithi Shaw",
                email: "tithi_ua2603cdh132@iitp.ac.in"
            },
            {
                name: "Aryan Anand",
                email: "aryan_ua2604aih107@iitp.ac.in"
            },
            {
                name: "Asmi Jha",
                email: "asmi_ua2603cdh36@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEAM_KHALNAAYAK_074",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 14
                },
                {
                    level: 2,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 10
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 13
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 2
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 4
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 8
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 3
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 5
                }
            ]
        }
    },
    {
        teamName: "Fourbidden",
        leaderName: "Ansh Kumar",
        leaderEmail: "ansh_ua2602bbh09@iitp.ac.in",
        members: [
            {
                name: "Ansh Kumar",
                email: "ansh_ua2602bbh09@iitp.ac.in"
            },
            {
                name: "Tanu shri Pathak",
                email: "tanu_ua2603aih98@iitp.ac.in"
            },
            {
                name: "Anamika Verma",
                email: "anamika_ua2604cdh06@iitp.ac.in"
            },
            {
                name: "Abdus Sami",
                email: "abdus_ua2604aih96@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_FOURBIDDEN_075",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 6
                },
                {
                    level: 2,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 7
                },
                {
                    level: 3,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 15
                },
                {
                    level: 4,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 12
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 1
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 11
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 8
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 9
                }
            ]
        }
    },
    {
        teamName: "Treasure Seekers",
        leaderName: "Shantanu Kumar",
        leaderEmail: "shantanu_ua2603cdh279@iitp.ac.in",
        members: [
            {
                name: "Shantanu Kumar",
                email: "shantanu_ua2603cdh279@iitp.ac.in"
            },
            {
                name: "Hariom Kumar",
                email: "hariom_ua2603cdh272@iitp.ac.in"
            },
            {
                name: "Ayush Sharma",
                email: "ayush_ua2604aih111@iitp.ac.in"
            },
            {
                name: "Sanskar Pathak",
                email: "sanskar_ua2603aih186@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TREASURE_SEEKERS_076",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 1
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 13
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 9
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 4
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 11
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 5
                },
                {
                    level: 7,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 10
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 14
                }
            ]
        }
    },
    {
        teamName: "The Dominators",
        leaderName: "Sakshi Singh",
        leaderEmail: "sakshi_ua2601bbh54@iitp.ac.in",
        members: [
            {
                name: "Sakshi Singh",
                email: "sakshi_ua2601bbh54@iitp.ac.in"
            },
            {
                name: "Kumar sundram",
                email: "Kumar_ua2602bbh60@iitp.ac.in"
            },
            {
                name: "Sanskar keshri",
                email: "sanskar_ua2601bbh55@iitp.ac.in"
            },
            {
                name: "Arnav Arya",
                email: "arnav_ua2601bbh33@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_THE_DOMINATORS_077",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 3
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 2
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 6
                },
                {
                    level: 4,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 7
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 8
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 15
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 12
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 9
                }
            ]
        }
    },
    {
        teamName: "SpiritX",
        leaderName: "PRASHANT YADAV",
        leaderEmail: "prashant_ua2603cdh200@iitp.ac.in",
        members: [
            {
                name: "PRASHANT YADAV",
                email: "prashant_ua2603cdh200@iitp.ac.in"
            },
            {
                name: "Aditya Raj",
                email: "aditya_ua2603cdh12@iitp.ac.in"
            },
            {
                name: "Indrajeet Kumar",
                email: "indrajeet_ua2603cdh59@iitp.ac.in"
            },
            {
                name: "Aryan Verma",
                email: "aryan_ua2603aih135@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SPIRITX_078",
            levels: [
                {
                    level: 1,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 15
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 8
                },
                {
                    level: 3,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 10
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 12
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 1
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 7
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 11
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 4
                }
            ]
        }
    },
    {
        teamName: "Let's See 👀",
        leaderName: "Krishan Raj",
        leaderEmail: "krishan_24a12res328@iitp.ac.in",
        members: [
            {
                name: "Krishan Raj",
                email: "krishan_24a12res328@iitp.ac.in"
            },
            {
                name: "Harsh Raj",
                email: "harsh_24a12res273@iitp.ac.in"
            },
            {
                name: "Ashish Raj",
                email: "ashish_24a12res154@iitp.ac.in"
            },
            {
                name: "Kshitij Raj",
                email: "kshitij_24a12res333@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_LET_S_SEE_079",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 2
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 9
                },
                {
                    level: 3,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 5
                },
                {
                    level: 4,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 3
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 13
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 4
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 14
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 6
                }
            ]
        }
    },
    {
        teamName: "devSena",
        leaderName: "Mohit Kumar",
        leaderEmail: "mohit_ua2603aih60@iitp.ac.in",
        members: [
            {
                name: "Mohit Kumar",
                email: "mohit_ua2603aih60@iitp.ac.in"
            },
            {
                name: "Indrajeet Kumar",
                email: "indrajeet_ua2603cdh59@iitp.ac.in"
            },
            {
                name: "Saket Kumar",
                email: "saket_ua2604aih153@iitp.ac.in"
            },
            {
                name: "Kumar Vaibhav",
                email: "kumar_ua2604cdh125@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_DEVSENA_080",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 8
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 5
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 13
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 1
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 14
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 15
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 2
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 12
                }
            ]
        }
    },
    {
        teamName: "Puzzle hunter",
        leaderName: "Rishikesh raj",
        leaderEmail: "rishikesh_24a12res1248@iitp.ac.in",
        members: [
            {
                name: "Rishikesh raj",
                email: "rishikesh_24a12res1248@iitp.ac.in"
            },
            {
                name: "Ranveer raj",
                email: "ranveer_24a12res1045@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_PUZZLE_HUNTER_081",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 10
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 11
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 1
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 14
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 2
                },
                {
                    level: 6,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 6
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 3
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 7
                }
            ]
        }
    },
    {
        teamName: "The Velocity (xPS Smashers)",
        leaderName: "Priyanshu Sharma",
        leaderEmail: "priyanshu_24a12res482@iitp.ac.in",
        members: [
            {
                name: "Priyanshu Sharma",
                email: "priyanshu_24a12res482@iitp.ac.in"
            },
            {
                name: "Abhishek Kumar",
                email: "abhishek_24a12res808@iitp.ac.in"
            },
            {
                name: "Priyanshu Ranjan",
                email: "priyanshu_24a12res474@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_THE_VELOCITY_XPS_SMASHERS_082",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 11
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 6
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 7
                },
                {
                    level: 4,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 5
                },
                {
                    level: 5,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 10
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 3
                },
                {
                    level: 7,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 8
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 13
                }
            ]
        }
    },
    {
        teamName: "Hunter king",
        leaderName: "Md Minhaj Alam",
        leaderEmail: "mdminhaj_ua2603cdh78@iitp.ac.in",
        members: [
            {
                name: "Md Minhaj Alam",
                email: "mdminhaj_ua2603cdh78@iitp.ac.in"
            },
            {
                name: "Aditya raj",
                email: "aditya_ua2604aih05@iitp.ac.in"
            },
            {
                name: "Nitish kumar",
                email: "nitish_ua2603cdh90@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_HUNTER_KING_083",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 7
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 15
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 5
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 3
                },
                {
                    level: 5,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 11
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 9
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 12
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 4
                }
            ]
        }
    },
    {
        teamName: "Riddle Agents",
        leaderName: "Aparna Singh",
        leaderEmail: "aparna_ua2503aih52@iitp.ac.in",
        members: [
            {
                name: "Aparna Singh",
                email: "aparna_ua2503aih52@iitp.ac.in"
            },
            {
                name: "Aayush Babu",
                email: "aayush_25s12res03@iitp.ac.in"
            },
            {
                name: "Soni Priya",
                email: "soni_ua2503cdh734@iitp.ac.in"
            },
            {
                name: "Raj Rausan",
                email: "raj_25s12res210@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_RIDDLE_AGENTS_084",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 4
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 12
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 2
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 8
                },
                {
                    level: 5,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 9
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 13
                },
                {
                    level: 7,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 10
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 14
                }
            ]
        }
    },
    {
        teamName: "Fortune 3",
        leaderName: "Anshika Awasthi",
        leaderEmail: "anshika_25s12res190@iitp.ac.in",
        members: [
            {
                name: "Anshika Awasthi",
                email: "anshika_25s12res190@iitp.ac.in"
            },
            {
                name: "Shivam Shandilya",
                email: "shivam_24a12res637@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_FORTUNE_3_085",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 6
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 8
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 12
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 7
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 5
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 10
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 1
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 15
                }
            ]
        }
    },
    {
        teamName: "Jadugar",
        leaderName: "Anurag",
        leaderEmail: "anurag_ua2604aih15@iitp.ac.in",
        members: [
            {
                name: "Anurag",
                email: "anurag_ua2604aih15@iitp.ac.in"
            },
            {
                name: "Papu",
                email: "papu_UA2604AIH178@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_JADUGAR_086",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 13
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 9
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 11
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 15
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 14
                },
                {
                    level: 6,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 1
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 4
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 2
                }
            ]
        }
    },
    {
        teamName: "TeamAdmin",
        leaderName: "Sayan Dutta",
        leaderEmail: "sayan_ua2504cdh152@iitp.ac.in",
        members: [
            {
                name: "Sayan Dutta",
                email: "sayan_ua2504cdh152@iitp.ac.in"
            },
            {
                name: "Dipankar Biswas",
                email: "dipankar_ua2504aih297@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEAMADMIN_087",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 5
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 2
                },
                {
                    level: 3,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 1
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 12
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 3
                },
                {
                    level: 6,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 7
                },
                {
                    level: 7,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 6
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 11
                }
            ]
        }
    },
    {
        teamName: "Shadow seekers",
        leaderName: "Bitu kumar",
        leaderEmail: "bitu_ua2603cdh42@iitp.ac.in",
        members: [
            {
                name: "Bitu kumar",
                email: "bitu_ua2603cdh42@iitp.ac.in"
            },
            {
                name: "Avinash kumar pandey",
                email: "avinash_ua2603cdh163@iitp.ac.in"
            },
            {
                name: "Akshay shourya",
                email: "akshay_ua2604aih09@iitp.ac.in"
            },
            {
                name: "Dhruv Singh",
                email: "dhruv_2601bbh38@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_SHADOW_SEEKERS_088",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 9
                },
                {
                    level: 2,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 14
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 15
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 8
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 13
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 6
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 4
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 3
                }
            ]
        }
    },
    {
        teamName: "Code Hashira",
        leaderName: "Mohd Sahil",
        leaderEmail: "Mohd_24a12res380@iitp.ac.in",
        members: [
            {
                name: "Mohd Sahil",
                email: "Mohd_24a12res380@iitp.ac.in"
            },
            {
                name: "Ayush Raj",
                email: "ayush_24a12res897@iitp.ac.in"
            },
            {
                name: "Parveen Kumar",
                email: "Parveen_24a12res426@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_CODE_HASHIRA_089",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 12
                },
                {
                    level: 2,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 14
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 3
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 4
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 10
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 2
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 9
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 5
                }
            ]
        }
    },
    {
        teamName: "NeuroBots",
        leaderName: "Pratik Kumar",
        leaderEmail: "pratik_ua2601bbh49@iitp.ac.in",
        members: [
            {
                name: "Pratik Kumar",
                email: "pratik_ua2601bbh49@iitp.ac.in"
            },
            {
                name: "Kushagra Shrivastava",
                email: "kushagra_ua2602bbh28@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_NEUROBOTS_090",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 15
                },
                {
                    level: 2,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 1
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 11
                },
                {
                    level: 4,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 13
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 6
                },
                {
                    level: 6,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 10
                },
                {
                    level: 7,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 7
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 8
                }
            ]
        }
    },
    {
        teamName: "Astral Minds",
        leaderName: "Sangam Prasad",
        leaderEmail: "prasad_ua2503cdh556@iitp.ac.in",
        members: [
            {
                name: "Sangam Prasad",
                email: "prasad_ua2503cdh556@iitp.ac.in"
            },
            {
                name: "Niraj Sonmane",
                email: "niraj_ua2503aih145@iitp.ac.in"
            },
            {
                name: "Rajeev Kumar",
                email: "rajeev_ua2504cdh217@iitp.ac.in"
            },
            {
                name: "Mayur wayal",
                email: "wayal_ua2503aih270@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_ASTRAL_MINDS_091",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 14
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 2
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 3
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 6
                },
                {
                    level: 5,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 15
                },
                {
                    level: 6,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 11
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 5
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 1
                }
            ]
        }
    },
    {
        teamName: "Cooked team",
        leaderName: "Anand Kumar",
        leaderEmail: "annad_ua2604aih11@iit.ac.in",
        members: [
            {
                name: "Anand Kumar",
                email: "annad_ua2604aih11@iit.ac.in"
            },
            {
                name: "Satyam Agrawal",
                email: "satyam_ua2604aih201@iitp.ac.in"
            },
            {
                name: "Shubhangi Priya",
                email: "shubhangi_ua2604aih82@iitp.ac.in"
            },
            {
                name: "Rishu Kumari",
                email: "rishu_ua2603cdh212@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_COOKED_TEAM_092",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 12
                },
                {
                    level: 2,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 9
                },
                {
                    level: 3,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 14
                },
                {
                    level: 4,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 10
                },
                {
                    level: 5,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 4
                },
                {
                    level: 6,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 13
                },
                {
                    level: 7,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 7
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 8
                }
            ]
        }
    },
    {
        teamName: "Team Rocket",
        leaderName: "Katyani Kumari",
        leaderEmail: "katyayani_24a12res306@iitp.ac.in",
        members: [
            {
                name: "Katyani Kumari",
                email: "katyayani_24a12res306@iitp.ac.in"
            },
            {
                name: "Goongoon Kumari",
                email: "goongoon_24a12res254@iitp.ac.in"
            }
        ],
        route: {
            routeCode: "ROUTE_TEAM_ROCKET_093",
            levels: [
                {
                    level: 1,
                    route: "phoenix-graffiti",
                    clue: "Before the realm was frozen, it rose from ashes. Though a new world has emerged, the emblem of its former glory remains untouched, its wings forever etched into the Overworld.",
                    questionIndex: 3
                },
                {
                    level: 2,
                    route: "oat",
                    clue: "Not all worlds are built from blocks. Some are woven from voices, melodies, and stories that exist only until the final applause.",
                    questionIndex: 7
                },
                {
                    level: 3,
                    route: "admin-block",
                    clue: "Every world has its players, but not every player governs the world. Seek the place where rules are established, permissions are granted, and the realm is kept in order.",
                    questionIndex: 13
                },
                {
                    level: 4,
                    route: "asima",
                    clue: "As darkness settles across the Overworld,\nShelter awaits those who walk in Alex's footsteps.\nIn a sanctuary named after a master of molecules,\nMysteries linger beyond its walls.\nAnother discovery awaits those who read beginnings.",
                    questionIndex: 1
                },
                {
                    level: 5,
                    route: "aeroplane",
                    clue: "Beyond the limits of the Overworld,\nWhere even Elytra would envy its wings,\nLies a creation destined for the skies,\nYet imprisoned by the very ground beneath.",
                    questionIndex: 11
                },
                {
                    level: 6,
                    route: "nescafe",
                    clue: "Its origin rests where feathered creatures dwell,\nYet its essence breaks the slumbering spell.\nNo bed is placed, no night is skipped,\nStill, weary adventurers refuse to sleep.",
                    questionIndex: 5
                },
                {
                    level: 7,
                    route: "gymkhana",
                    clue: "Here, experience cannot be stored in bottles, strength cannot be borrowed from potions, and victory cannot be crafted. Everything must be earned.",
                    questionIndex: 15
                },
                {
                    level: 8,
                    route: "sac",
                    clue: "The Overworld has yielded its secrets, and the unknown has become familiar. Yet the final mystery lies within coordinates you never had to decipher, where your adventure was born before the first quest unfolded.",
                    questionIndex: 10
                }
            ]
        }
    }
];
