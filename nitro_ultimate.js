/*
 Discord Nitro Fake Unlock (Ultimate Edition)
 Shadowrocket HTTP-Response Script
*/

let obj = JSON.parse($response.body);

// Fake account info
obj.premium_type = 2;   // Nitro Full
obj.nitro = true;
obj.premium = true;
obj.flags = 0;
obj.premium_since = "2023-01-01T00:00:00.000000+00:00";

// Fake banner
obj.banner = "a_abcdefabcdefabcdefabcdefabcdef";  // banner ID giả
obj.banner_color = "#FF69B4";                     // màu banner (hồng nổi bật)

// Fake avatar decoration (avatar frame)
obj.avatar_decoration = {
    asset: "a_z9y8x7w6v5u4t3s2r1",               // asset ID giả
    sku_id: "111111111111111111"                 // SKU giả
};

// Fake badges (full VIP look)
obj.public_flags = 0;
obj.flags = 0;
obj.badges = [
    {
        id: "1",
        description: "Discord Staff",
        icon: "staff",
        name: "Staff"
    },
    {
        id: "2",
        description: "Partnered Server Owner",
        icon: "partner",
        name: "Partner"
    },
    {
        id: "3",
        description: "HypeSquad Events",
        icon: "hypesquad",
        name: "HypeSquad Events"
    },
    {
        id: "4",
        description: "Bug Hunter Level 1",
        icon: "bughunter_1",
        name: "Bug Hunter"
    },
    {
        id: "5",
        description: "Bug Hunter Level 2",
        icon: "bughunter_2",
        name: "Bug Hunter Level 2"
    },
    {
        id: "6",
        description: "Early Supporter",
        icon: "early_supporter",
        name: "Early Supporter"
    },
    {
        id: "7",
        description: "HypeSquad Bravery",
        icon: "bravery",
        name: "HypeSquad Bravery"
    },
    {
        id: "8",
        description: "HypeSquad Brilliance",
        icon: "brilliance",
        name: "HypeSquad Brilliance"
    },
    {
        id: "9",
        description: "HypeSquad Balance",
        icon: "balance",
        name: "HypeSquad Balance"
    },
    {
        id: "10",
        description: "Verified Bot Developer",
        icon: "verified_developer",
        name: "Verified Bot Dev"
    },
    {
        id: "11",
        description: "Nitro",
        icon: "premium",
        name: "Nitro"
    }
];

$done({ body: JSON.stringify(obj) });
