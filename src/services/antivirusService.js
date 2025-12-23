import CryptoJS from 'crypto-js';

// БАЗА СИГНАТУР ВИРУСОВ - будет заполняться из JSON
let VIRUS_SIGNATURES = {
  
  '44d88612fea8a8f36de82e1278abb02f': 'EICAR-Test-File',
  '3395856ce81f2b7382dee72602f798b642f14140': 'EICAR-Test-File',
  "b01ee228c4a61a5c06b01160790f9f7c": "Malware.BlueScreen.exe",
  "e7cc238b6767401f6e3018d3f0acfe6d207450f8": "Malware.BlueScreen.exe",
  "14e6ac84d824c0cf6ea8ebb5b3be10f8893449474096e59ff0fd878d49d0c160": "Malware.BlueScreen.exe",
  "99ec3237394257cb0b5c24affe458f48": "Malware.Bolbi.vbs",
  "5300e68423da9712280e601b51622c4b567a23a4": "Malware.Bolbi.vbs",
  "ec17f950f6ee9c0c237d93bc0b766aa6e2ab458c70320b534212043128177b51": "Malware.Bolbi.vbs",
  "83616cb4bfac253cb787da1f2246d924": "Malware.BonziKill.txt",
  "b58a281cf5a66562089f20751753aea978d10dcc": "Malware.BonziKill.txt",
  "8d6c573d545f20369badee95cffe04c33fbe35d018777ca041be39b9c4034de3": "Malware.BonziKill.txt",
  "0eeb59abb53bb2aef4fa819f8437a643": "Malware.Carewmr.vbs",
  "14e9b3223662b5d74aca26edffb4eea27e8c6f23": "Malware.Carewmr.vbs",
  "2f5d32b3f1990ed53857aba65bc428a3fa33d231c1c059b8a8b2ed09076ad607": "Malware.Carewmr.vbs",
  "7ef5041a34640ed2a0c8d7e2f93a766c": "Malware.DudleyTrojan.bat",
  "6d72cbf9a5506ff83ec0540115486a5caaaf769f": "Malware.DudleyTrojan.bat",
  "0acfa30fa34bbbee82ee3c058215b545c7bb90bfc646d01523ab635694a9f0d9": "Malware.DudleyTrojan.bat",
  "3fe4e634609bc5545b62a02e74295ef3": "Malware.L0Lz.bat",
  "5013b9ca5e142c76e0e8178d05afc4732a5da68a": "Malware.L0Lz.bat",
  "1c49f20f7fd12a911aabcb9b304302e8e2b8a60510414729c3d2aeed934000ec": "Malware.L0Lz.bat",
  "d109a8ebcf76c7f6f111aad5f51f26d1": "Malware.Offiz.js",
  "67a5665a9a6730f974f9002d3abc61df27d8391a": "Malware.Offiz.js",
  "0af1714df8dc760611a591819bc2a04d95ac22e7944b8bf296eb7956993df2f2": "Malware.Offiz.js",
  "5f616a8fb9ce44ed75834487405be446": "Malware.vi4a.apk",
  "8ae9c48e6a8a21b4c8068e0b8855240978637fdf": "Malware.vi4a.apk",
  "b0ff5690c31f160808a869a14fa55f9e38c82de81cf98b895badc88c997ee45c": "Malware.vi4a.apk",
  "330dacbc1bfca14a859d61d73fba95ec": "Malware.WindowsXPHorrorEdition.txt",
  "8e9a12462bcca129d4a8da8cac396038b9448046": "Malware.WindowsXPHorrorEdition.txt",
  "4e1974323dbc6e12e3908055b80ce59a8b65b3909d4aa8756996226b57cbec22": "Malware.WindowsXPHorrorEdition.txt",
  "692815cce754b02fe5085375cab1f7b2": "Malware.Frankenstein.doc",
  "732284173858d6b671c2fec0456e3c0fdfc063ce": "Malware.Frankenstein.doc",
  "6be18e3afeec482c79c9dea119d11d9c1598f59a260156ee54f12c4d914aed8f": "Malware.Frankenstein.doc",
  "9f01767647e2e72f446d374bbcb20c53": "Malware.elite.apk",
  "f6b1adcd7723b525418a05bcede5c671366d7ab3": "Malware.elite.apk",
  "fcee982b3d0e1601b40078d98df03503668aec7542721f921ae8248bc3cec3a1": "Malware.elite.apk",
  "61b29201190909e848107d93063726ca": "Malware.Grave.apk",
  "f6505a3b56fdbbc54e1624793581afe45010c890": "Malware.Grave.apk",
  "64c874d0a67387d174fbf18811ef23e9d9b0f532ed7f805e542dacdf3c9d42f9": "Malware.Grave.apk",
  "45be5a7857a4fa1c5eadd519e9402e8a": "Malware.mobelejen.apk",
  "36feb0809c1853f9a1f6d587302691abd7ce90e9": "Malware.mobelejen.apk",
  "7d59e24f4bdf28a846d21e2608796f7e91389c4778bec75369d7b05e3f8449a5": "Malware.mobelejen.apk",
  "28ac5460e68eb83737ae2d3cd4f1d49f": "Malware.Malum.apk",
  "97fc58ce2d7d952fe512856a0d3f52fa68329a9b": "Malware.Malum.apk",
  "b2f3fe699dc862eeb3f471c0ee3075f5edfa7aa9f9eb3815cf34802f24112397": "Malware.Malum.apk",
  "42585ccd2b7867c12052653e4d54b7cc": "Malware.Mobile_Legends_Adventure.apk",
  "a9348c3aabcc0171d1e35edeb37fd2da0fff0ad4": "Malware.Mobile_Legends_Adventure.apk",
  "b47bcc55ca8dc0625a145d6809cfa3ad78e9e3b4f33bc608b5bcaf7e9e1e5827": "Malware.Mobile_Legends_Adventure.apk",
"1436f554a802f4c7e07353dfe74ca46f": "Malware.please-read-me.txt",
  "b22489ca2f9b9c84d795522004b3d8d2a34f9dca": "Malware.please-read-me.txt",
  "633a4fbd6175c571216d4a5af7f9fffeffda161717578798015bd8dafc3c5b96": "Malware.please-read-me.txt",
 "e0a3ab130609c80b452ee423d3a55355": "Malware.HeadTail.vbs",
  "f5408df5f8d2765738db8f5080bb88cab105c038": "Malware.HeadTail.vbs",
  "af1de4b7c65071f490cfd1425c45c9538fd7888cb7dc509304d8ec11cb046649": "Malware.HeadTail.vbs",
  "1d451506237077f8b09f5e977ffec232": "Malware.Aurora_Worm_v1-Cracked_by_RoN1N.exe",
  "f8bb2b74d165a1f9e76dd64779f5853277e185b8": "Malware.Aurora_Worm_v1-Cracked_by_RoN1N.exe",
  "3dbcf4f75dbe901b2b555f8c929ced4ec56645e4a628a28d621221c6e8f00c60": "Malware.Aurora_Worm_v1-Cracked_by_RoN1N.exe",
  "3e59f5134174756398c9f2272e0c2dd6": "Malware.archive.zip",
  "7c8efef481a317a663baba5f0eaf492f90bdc79a": "Malware.archive.zip",
  "b158afc4fb23356c156bb596602b68871c52ed7c8a5c3a14c5c7da4dd0f44b9b": "Malware.archive.zip",
"6f5767ec5a9cc6f7d195dde3c3939120": "Malware.CodeRed.a.exe",
  "4605a2d0aae8fa5ec0b72973bea928762cc6d002": "Malware.CodeRed.a.exe",
  "59fe169797953f2046b283235fe80158ebf02ba586eabfea306402fba8473dae": "Malware.CodeRed.a.exe",
  "ce1e76c6636e61b1944ce10266c35473": "Malware.Loveware.txt",
  "ac5a9e7a811316bb3e1dbcb9c5812b565e0c4113": "Malware.Loveware.txt",
  "009c6b5f86cca491dae2fc0a31fb10daee26fb1d526f474b32ccbc03a9417c12": "Malware.Loveware.txt",
  "71c981d4f5316c3ad1deefe48fddb94a": "Malware.Opaserv.l.exe",
  "8e59bbdb29c4234bfcd0465bb6526154bd98b8e4": "Malware.Opaserv.l.exe",
  "de709dacac623c637448dc91f6dfd441a49c89372af2c53e2027e4af5310b95d": "Malware.Opaserv.l.exe",
  "c52f20a854efb013a0a1248fd84aaa95": "Malware.EternalRocks.exe",
  "8a2cfe220eebde096c17266f1ba597a1065211ab": "Malware.EternalRocks.exe",
  "cf8533849ee5e82023ad7adbdbd6543cb6db596c53048b1a0c00b3643a72db30": "Malware.EternalRocks.exe",
"0494f6c3c9f11a26cdebca62914d517e": "Malware.trickbot.zip",
  "e9f22b11117cfff95a5091189593aef071a3c6c4": "Malware.trickbot.zip",
  "e1382889e918bd1f2f87f5c13a1a2ebe5fa1a0cc89740c80683fefec81ff7097": "Malware.trickbot.zip",
  "a51916afc1509fc0cdad7cbb6ec38521": "Malware.8200755cbedd6f15eecd8207eba534709a01957b172d7a051b9cc4769ddbf233.zip",
  "2dfd83a25e7badc637ed098981f9b3c4569a21ad": "Malware.8200755cbedd6f15eecd8207eba534709a01957b172d7a051b9cc4769ddbf233.zip",
  "0b60463468b744f72f50c20f7f8e5ad0801e86123f22d770b8cef64c7ef53caa": "Malware.8200755cbedd6f15eecd8207eba534709a01957b172d7a051b9cc4769ddbf233.zip",
  "a7691ac28ebefd6ec4189e13afa775f9": "Malware.DDOSER-APRIL-PATCH.zip",
  "fc22cb1b5bc52baf987aae4c777f56bb2ddd5f5b": "Malware.DDOSER-APRIL-PATCH.zip",
  "65a9396bc13d17e3572aea51e857cca1ddbda753b8fc581b0a8889f56050d940": "Malware.DDOSER-APRIL-PATCH.zip",
  "eb3cc3fcaf5b2a4b6ca421cf4524d712": "Malware.Destroy_DoS.zip",
  "57b898c42c483bb5e37caa08216ead6902aca81e": "Malware.Destroy_DoS.zip",
  "c48ac1188b977d6f285a65abfa1c0cae4487f0b2720d04cbdb4ddc2262cad24a": "Malware.Destroy_DoS.zip",
  "fb18cea7babcd28a22d38bd6f32e4178": "Malware.DevModding_DDos_v3.zip",
  "79a09faa002dfb38a83bde3498e0b52275431837": "Malware.DevModding_DDos_v3.zip",
  "70bfba752c5a67902892b89c64391497853ac9f0f576b544d90a114fb64b8ba9": "Malware.DevModding_DDos_v3.zip",
  "23c3066ad3017ec278c44c0b36d36b97": "Malware.ddoser.zip",
  "e483b66cfef3458a6a290aab324c788a451458ef": "Malware.ddoser.zip",
  "89ca73227c8aa89ef8b8c6991518268adf8191850fa7aec05548f60339293651": "Malware.ddoser.zip",
  "7248e96691a9c506f36ad04b624789f8": "Malware.D_Ds_Hk_Tls_Pck_1.0.rar",
  "3c0543d778917f88dedc6746c832b8e1c42fb6cc": "Malware.D_Ds_Hk_Tls_Pck_1.0.rar",
  "56881139c03eb757d3fbb3329e64610950ea02f25f1d2baf0718823fff72d4b6": "Malware.D_Ds_Hk_Tls_Pck_1.0.rar",
  "fc43f32e7649dd799534e97573e32f35": "Malware.INSTRUCTIONS_READ_ME_.txt",
  "ffeaf26ba34eca5e7be63b0f9d2bdd0b9cc802ad": "Malware.INSTRUCTIONS_READ_ME_.txt",
  "939ee1847aee68d3b7be031bff1afd2fcedd25746506c8ec98c9e02e7eff482b": "Malware.INSTRUCTIONS_READ_ME_.txt",
  "6520d9ab650c992b25c6467324baa2b2": "Malware.website_ip_grabber.exe",
  "0a1f8a830228eb8f6229fed60b1171b2cdbfa5c1": "Malware.website_ip_grabber.exe",
  "1100b197992c499e5ae8d484ab83ef06e20e46d4f74847e2f838c98ee1c0caeb": "Malware.website_ip_grabber.exe",
  "4842d5cc29c97aa611fba5ca07b060a5": "Malware.9384b9e39334479194aacb53cb25ace289b6afe2e41bdc8619b2d2cae966b948",
  "f93772038406f28fa4ca1cfb23349193562414b2": "Malware.9384b9e39334479194aacb53cb25ace289b6afe2e41bdc8619b2d2cae966b948",
  "9384b9e39334479194aacb53cb25ace289b6afe2e41bdc8619b2d2cae966b948": "Malware.9384b9e39334479194aacb53cb25ace289b6afe2e41bdc8619b2d2cae966b948",
  "b2e0eede7b18253dccd0d44ebb5db85a": "Malware.7f18e5b5b7645a80a0d44adf3fecdafcbf937bfe30a4cfb965a1421e034996dd",
  "ee5db9590090efd5549e1c17ec1ee956ef1ed3d1": "Malware.7f18e5b5b7645a80a0d44adf3fecdafcbf937bfe30a4cfb965a1421e034996dd",
  "7f18e5b5b7645a80a0d44adf3fecdafcbf937bfe30a4cfb965a1421e034996dd": "Malware.7f18e5b5b7645a80a0d44adf3fecdafcbf937bfe30a4cfb965a1421e034996dd",
  "aa55272ad8db954381a8eab889f087cf": "Malware.d1e82d4a37959a9e6b661e31b8c8c6d2813c93ac92508a2771b2491b04ea2485",
  "d7df26bf57530c0475247b0f3335e5d19d9cb30d": "Malware.d1e82d4a37959a9e6b661e31b8c8c6d2813c93ac92508a2771b2491b04ea2485",
  "d1e82d4a37959a9e6b661e31b8c8c6d2813c93ac92508a2771b2491b04ea2485": "Malware.d1e82d4a37959a9e6b661e31b8c8c6d2813c93ac92508a2771b2491b04ea2485",
  "d4e533f9c11b5cc9e755d94c1315553a": "Malware.7745b070943e910e8807e3521ac7b7a01401d131bf6c18a63433f8177ed539a6",
  "9e15020cd2688b537bae18e5f291ee8cbe9a85e7": "Malware.7745b070943e910e8807e3521ac7b7a01401d131bf6c18a63433f8177ed539a6",
  "7745b070943e910e8807e3521ac7b7a01401d131bf6c18a63433f8177ed539a6": "Malware.7745b070943e910e8807e3521ac7b7a01401d131bf6c18a63433f8177ed539a6",
  "ae747bc7fff9bc23f06635ef60ea0e8d": "Malware.103b8404dc64c9a44511675981a09fd01395ee837452d114f1350c295357c046",
  "64315e834f67905ed4e47f36155362a78ac23462": "Malware.103b8404dc64c9a44511675981a09fd01395ee837452d114f1350c295357c046",
  "103b8404dc64c9a44511675981a09fd01395ee837452d114f1350c295357c046": "Malware.103b8404dc64c9a44511675981a09fd01395ee837452d114f1350c295357c046",
  "100bff2f4ee4d88b005bb016daa04fe6": "Malware.90b61cc77bb2d726219fd00ae2d0ecdf6f0fe7078529e87b7ec8e603008232d5",
  "36e5f8f70890601aa2adaffb203afd06516097f0": "Malware.90b61cc77bb2d726219fd00ae2d0ecdf6f0fe7078529e87b7ec8e603008232d5",
  "90b61cc77bb2d726219fd00ae2d0ecdf6f0fe7078529e87b7ec8e603008232d5": "Malware.90b61cc77bb2d726219fd00ae2d0ecdf6f0fe7078529e87b7ec8e603008232d5",
  "c947363b50231882723bd6b07bc291ca": "Malware.985ffee662969825146d1b465d068ea4f5f01990d13827511415fd497cf9db86",
  "7b9a425f09da9be5dda5facff18c5fd15eed253a": "Malware.985ffee662969825146d1b465d068ea4f5f01990d13827511415fd497cf9db86",
  "985ffee662969825146d1b465d068ea4f5f01990d13827511415fd497cf9db86": "Malware.985ffee662969825146d1b465d068ea4f5f01990d13827511415fd497cf9db86",
  "76fe4fdd628218f630ba50f91ceba852": "Malware.041bc20ca8ac3161098cbc976e67e3c0f1b672ad36ecbe22fd21cbd53bcaa742",
  "6e90f2fe619597115e5b8dd8b0d1fb0c8ad33fa4": "Malware.041bc20ca8ac3161098cbc976e67e3c0f1b672ad36ecbe22fd21cbd53bcaa742",
  "041bc20ca8ac3161098cbc976e67e3c0f1b672ad36ecbe22fd21cbd53bcaa742": "Malware.041bc20ca8ac3161098cbc976e67e3c0f1b672ad36ecbe22fd21cbd53bcaa742",
  "3a371a09bfcba3d545465339f1e1d481": "Malware.2378e76aba1ad6e0c937fb39989217bf0de616fdad4726c0f4233bf5414cde86",
  "7f5712878929aab6a2ab297072a5a5f3d3c15a01": "Malware.2378e76aba1ad6e0c937fb39989217bf0de616fdad4726c0f4233bf5414cde86",
  "2378e76aba1ad6e0c937fb39989217bf0de616fdad4726c0f4233bf5414cde86": "Malware.2378e76aba1ad6e0c937fb39989217bf0de616fdad4726c0f4233bf5414cde86",
  "682ac123d740321e6ba04d82e8cc4ed8": "Malware.453468b86856665f2cc0e0e71668c0b6aac8b14326c623995ba5963f22257619",
  "088a8c8c2b7f9db92ec0ae39e1dc77c8707d3895": "Malware.453468b86856665f2cc0e0e71668c0b6aac8b14326c623995ba5963f22257619",
  "453468b86856665f2cc0e0e71668c0b6aac8b14326c623995ba5963f22257619": "Malware.453468b86856665f2cc0e0e71668c0b6aac8b14326c623995ba5963f22257619",
  "8f0cb7af15afe40ed85f35e1b40b8f38": "Malware.3205603282a636979a55aa1e1be518cd3adcbbe491745d996ceb4b5a4dece0c5",
  "525f97d6e7e3cbb611a1cf37e955c0656f4b3c06": "Malware.3205603282a636979a55aa1e1be518cd3adcbbe491745d996ceb4b5a4dece0c5",
  "3205603282a636979a55aa1e1be518cd3adcbbe491745d996ceb4b5a4dece0c5": "Malware.3205603282a636979a55aa1e1be518cd3adcbbe491745d996ceb4b5a4dece0c5",
  "799c965e0a5a132ec2263d5fea0b0e1c": "Malware.001eb377f0452060012124cb214f658754c7488ccb82e23ec56b2f45a636c859",
  "a15c5a706122fabdef1989c893c72c6530fedcb4": "Malware.001eb377f0452060012124cb214f658754c7488ccb82e23ec56b2f45a636c859",
  "001eb377f0452060012124cb214f658754c7488ccb82e23ec56b2f45a636c859": "Malware.001eb377f0452060012124cb214f658754c7488ccb82e23ec56b2f45a636c859",
  "3fe7b88a9ba6c5acee4faae760642b78": "Malware.6fe6808b9cfe654f526108ec61cb5211bb6601d28e192cadf06102073b54f69c",
  "bae245bc98c516604838c6ce5a233f066de44a50": "Malware.6fe6808b9cfe654f526108ec61cb5211bb6601d28e192cadf06102073b54f69c",
  "6fe6808b9cfe654f526108ec61cb5211bb6601d28e192cadf06102073b54f69c": "Malware.6fe6808b9cfe654f526108ec61cb5211bb6601d28e192cadf06102073b54f69c",
  "819b0fdb2b9c8a440b734a7b72522f12": "Malware.30c150419000d27dafcd5d00702411b2b23b0f5d7e4d0cc729a7d63b2e460a01",
  "f3aff7e1c44d21508eb60797211570c84a53597a": "Malware.30c150419000d27dafcd5d00702411b2b23b0f5d7e4d0cc729a7d63b2e460a01",
  "30c150419000d27dafcd5d00702411b2b23b0f5d7e4d0cc729a7d63b2e460a01": "Malware.30c150419000d27dafcd5d00702411b2b23b0f5d7e4d0cc729a7d63b2e460a01",
  "97cfb3c26a12e13792f7d1741309d767": "Malware.5fb29fb0136978b9ccf60750af09cec74a257a0ca9c47159ca74dbba21fbcc59",
  "a010f85cdda9f83cbc738eb1b41cd621f3d6018e": "Malware.5fb29fb0136978b9ccf60750af09cec74a257a0ca9c47159ca74dbba21fbcc59",
  "5fb29fb0136978b9ccf60750af09cec74a257a0ca9c47159ca74dbba21fbcc59": "Malware.5fb29fb0136978b9ccf60750af09cec74a257a0ca9c47159ca74dbba21fbcc59",
  "0263de27fd997a4904ee4a92f91ac733": "Malware.0ab8836efcaa62c7daac314e0b7ab1679319b2901578fd9e95ec3476b4c1a732",
  "da090fd76b2d92320cf7e55666bb5bd8f50796c9": "Malware.0ab8836efcaa62c7daac314e0b7ab1679319b2901578fd9e95ec3476b4c1a732",
  "0ab8836efcaa62c7daac314e0b7ab1679319b2901578fd9e95ec3476b4c1a732": "Malware.0ab8836efcaa62c7daac314e0b7ab1679319b2901578fd9e95ec3476b4c1a732",
    "75d14a5e3819d1545bf4a81b36cffe66": "Malware.022aeb126d2d80e683f7f2a3ee920874.zip",
  "b13e4086dee5efcc73fea11dd0940505688d796f": "Malware.022aeb126d2d80e683f7f2a3ee920874.zip",
  "c31f8475394784c03c9fea88b77c2056e892fe39adc38347bc56414e21a2e1cf": "Malware.022aeb126d2d80e683f7f2a3ee920874.zip",
  "c28e52d6f37f64d79d4f43fbde9c300a": "Malware.smb-7teux2sm.zip",
  "c55ff6edc8b7d6f03032226fd9cd4daa416b97e3": "Malware.smb-7teux2sm.zip",
  "542189e321cb0c3a7d0b25ebdb4d9926e0770e49c30791264855b0b9152a95ab": "Malware.smb-7teux2sm.zip",
  "8cf0853fd2b7aef2cb1495f6b9ce5117": "Malware.smb-onil0o36.zip",
  "988ea5e7f43f6e9884d38732651d5194d366af83": "Malware.smb-onil0o36.zip",
  "7e829dee117892c06a095c76c0c6d210550bd3372300d26d96b141a2e3629d5f": "Malware.smb-onil0o36.zip",
  "6eed178386859ac9b3ae49d3dcec297c": "Malware.Paypal.zip",
  "4e41a6375459adea394dc3ff8ec5f8fa189bf236": "Malware.Paypal.zip",
  "3e5ac22cc012f4db06e208f26782f682fa97afc7250d4a472ceee9c6ed50bfe2": "Malware.Paypal.zip",
  "d41d8cd98f00b204e9800998ecf8427e": "Malware.password_-_infected.txt",
  "da39a3ee5e6b4b0d3255bfef95601890afd80709": "Malware.password_-_infected.txt",
  "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855": "Malware.password_-_infected.txt",
  "7d2fd9505af5fe60726b7e1fcf309758": "Malware.8f3ac6cdd88765f6ee8def058bc1875e213ad18bc233914a509dc9b1fae9ca6f.zip",
  "0a22cc4c968d7e9d7c991d229812d9736fb20879": "Malware.8f3ac6cdd88765f6ee8def058bc1875e213ad18bc233914a509dc9b1fae9ca6f.zip",
  "7fe470761a31265b5d4eb6644e2c0d85616ce8598681f3624c18e65a15e4683e": "Malware.8f3ac6cdd88765f6ee8def058bc1875e213ad18bc233914a509dc9b1fae9ca6f.zip",
  "e0a770e5c5ed4903c32ff47a6d71b85d": "Malware.f73f985bf2f74cc1006a5e911bbd7940073809b01da2823a6bb1db85288c0926.zip",
  "78a4ea91f7b2d5fc9ca21b5249c7cc6a35c0217e": "Malware.f73f985bf2f74cc1006a5e911bbd7940073809b01da2823a6bb1db85288c0926.zip",
  "49dbd49df7b81076508c33ef47f629612f801d233f3df079b0bdd62310e64c6f": "Malware.f73f985bf2f74cc1006a5e911bbd7940073809b01da2823a6bb1db85288c0926.zip",
  "37216306c8dd5878e5f40b1b8ffeff28": "Malware.67f998459a1afe82a98a482dd5c84bb6c186b72303a3af9be0f6618a3e552d65.zip",
  "25321470cce0820f24409d00b265f1d8a9dd86a9": "Malware.67f998459a1afe82a98a482dd5c84bb6c186b72303a3af9be0f6618a3e552d65.zip",
  "447923d34dd9267e691314a830188425f57fe4034360c15331a2bc0b74829c64": "Malware.67f998459a1afe82a98a482dd5c84bb6c186b72303a3af9be0f6618a3e552d65.zip",
  "527ed1fd528f1fc0411ded6a0fe7aae7": "Malware.9a18e212ffdd94dd262de2eeab7758657dee156ee2ddebeec6b97df7227ab8be",
  "1ba7df77264a60ce99c4bff19f87f0d3836e8331": "Malware.9a18e212ffdd94dd262de2eeab7758657dee156ee2ddebeec6b97df7227ab8be",
  "9a18e212ffdd94dd262de2eeab7758657dee156ee2ddebeec6b97df7227ab8be": "Malware.9a18e212ffdd94dd262de2eeab7758657dee156ee2ddebeec6b97df7227ab8be",
    "dd79b82f2b6a47975c350de6a48bb68f": "Malware.smb-zlm7d8hi.7z",
  "56d151e0796e734232e61c0bf8eb5fd5048ba6d4": "Malware.smb-zlm7d8hi.7z",
  "4d97c4b40bb0d1e0a7d27f01f4f6d348c4041135f99190987a9f18b8218d6b8e": "Malware.smb-zlm7d8hi.7z",
  "856f7d5760486decc69dfd962dcb4839": "Malware.smb-37n0gip7.7z",
  "8bf8b2b4609d1935c91044da3c54a75ff7416d76": "Malware.smb-37n0gip7.7z",
  "ca7cb2bd87b622738cd898710d69bfd79e3b7602f3395e9f2c72f9ea49b15cb5": "Malware.smb-37n0gip7.7z",
  "9f6dde4ca0e588962881f386e82df770": "Malware.smb-ncqut0ao.7z",
  "63f2efc7f3f77762d0b3734843dea3d29b270aed": "Malware.smb-ncqut0ao.7z",
  "24dd7e5726cca55aa41a3a93dc5b26c667221f26d6a4f9a067d9abdacdcb7eb1": "Malware.smb-ncqut0ao.7z",
  "b26de71f61fa6530ee2b614d1b1c1d40": "Malware.smb-e7_udot9.7z",
  "d0501430bbe913025c8b9b6bdbd7670508551d20": "Malware.smb-e7_udot9.7z",
  "fd39137c11daf4d8c11cd8694e25573eb840db8e9f7f17266708b49d955c2d4c": "Malware.smb-e7_udot9.7z",
   "248cd700a82449f4b0d107e6a934ae2b": "Malware.Emotet_Trickbot_comparison.xlsx",
  "d1763d827d614ddd6f3ca046ec6d1cf880f4dc25": "Malware.Emotet_Trickbot_comparison.xlsx",
  "6ff88255226a7f0de338e8383904a6fd8af5eb630c28ae6846b107de41fa22ef": "Malware.Emotet_Trickbot_comparison.xlsx",
  "fbfbda6b9447ada73065145394a6ebd2": "Malware.readme.txt",
  "a983154d77d0c7f3cd418a7a8de714c98556a704": "Malware.readme.txt",
  "71df0d09140f4050eddbc685beb2ed77ae630a89a7409368037fcbf66c161b6d": "Malware.readme.txt",
  "1957fb36537df5d1a29fb7383bc7cde00cd88c77":"BackDoor.ShellNET.2",
  "96bf2f07c785f6889799458f0609293ccb005634":"svc_host.exe"

};


const SUSPICIOUS_PATTERNS = [
  // JavaScript опасные функции
  /eval\s*\(/i,
  /exec\s*\(/i,
  /setTimeout\s*\(/i,
  /setInterval\s*\(/i,
  /Function\s*\(/i,
  /document\.write\s*\(/i,
  /innerHTML\s*=/i,
  /outerHTML\s*=/i,
  /fromCharCode\s*\(/i,
  /String\.fromCharCode\s*\(/i,
  
  // PHP опасные функции
  /base64_decode\s*\(/i,
  /shell_exec\s*\(/i,
  /system\s*\(/i,
  /passthru\s*\(/i,
  /proc_open\s*\(/i,
  /popen\s*\(/i,
  /phpinfo\s*\(/i,
  /assert\s*\(/i,
  /chmod\s*\(/i,
  
  // PowerShell опасные команды
  /Invoke-Expression/i,
  /Start-Process/i,
  /DownloadString/i,
  /WebClient/i,
  /Net\.WebClient/i,
  
  // Бинарные сигнатуры (PE header)
  /MZ/,
  /PE\s*header/i,
  
  // Подозрительные строки
  /malware/i,
  /trojan/i,
  /virus/i,
  /ransomware/i,
  /keylogger/i,
  /backdoor/i,
  /exploit/i,
  /payload/i,
  /botnet/i,
  /rootkit/i
];

// Опасные расширения файлов
const DANGEROUS_EXTENSIONS = [
  '.exe', '.bat', '.cmd', '.scr', '.pif', '.com', 
  '.vbs', '.js', '.jar', '.app', '.dmg', '.sh',
  '.ps1', '.msi', '.dll', '.sys', '.drv', '.bin',
  '.ocx', '.cpl', '.hta', '.wsf', '.reg', '.inf'
];

// Подозрительные URL паттерны
const MALICIOUS_URL_PATTERNS = [
  /\.exe$/i,
  /\.bat$/i,
  /\.scr$/i,
  /\.pif$/i,
  /\.com$/i,
  /\.vbs$/i,
  /\.jar$/i,
  /phishing/i,
  /malware/i,
  /trojan/i,
  /virus/i,
  /keylogger/i,
  /ransomware/i,
  /exploit/i,
  /botnet/i
];

export const scanFile = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const fileData = e.target.result;
        const scanResult = analyzeFile(file, fileData);
        resolve(scanResult);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.readAsArrayBuffer(file);
  });
};

export const scanUrl = async (url) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const scanResult = analyzeUrl(url);
      resolve(scanResult);
    }, 1000);
  });
};

const analyzeFile = (file, fileData) => {

  
  const wordArray = CryptoJS.lib.WordArray.create(fileData);
   console.log(wordArray)
  const md5 = CryptoJS.MD5(wordArray).toString();
  const sha1 = CryptoJS.SHA1(wordArray).toString();
  const sha256 = CryptoJS.SHA256(wordArray).toString();
  

  

  const signatureMatch = VIRUS_SIGNATURES[md5] || VIRUS_SIGNATURES[sha1] || VIRUS_SIGNATURES[sha256];
  
  
  const fileExt = '.' + file.name.split('.').pop().toLowerCase();
  const hasDangerousExtension = DANGEROUS_EXTENSIONS.includes(fileExt);
  

  let contentAnalysis = { suspiciousPatterns: [], riskScore: 0 };
  
  if (file.type.startsWith('text/') || 
      file.name.endsWith('.js') || 
      file.name.endsWith('.html') || 
      file.name.endsWith('.php') ||
      file.name.endsWith('.txt') ||
      file.name.endsWith('.ps1') ||
      file.name.endsWith('.bat') ||
      file.name.endsWith('.vbs')) {
    try {
      const text = new TextDecoder().decode(fileData);
      contentAnalysis = analyzeFileContent(text, file.name);
    } catch (error) {
      console.warn('Could not decode file content:', error);
    }
  }
  
  
  let binaryAnalysis = { isExecutable: false, riskScore: 0 };
  if (fileData.byteLength > 2) {
    const header = new Uint8Array(fileData, 0, 2);
    
    if (header[0] === 0x4D && header[1] === 0x5A) {
      binaryAnalysis.isExecutable = true;
      binaryAnalysis.riskScore = 80;
      console.log('⚠️ Detected PE executable file');
    }
  }
  
  
  let threatLevel = 'clean';
  let threats = [];
  let riskScore = 0;
  
  if (signatureMatch) {
    threatLevel = 'malicious';
    threats.push(`🚨 ОБНАРУЖЕН ВИРУС: ${signatureMatch}`);
    riskScore += 100;
    // console.log('🚨 VIRUS DETECTED:', signatureMatch);
  }
  
  if (hasDangerousExtension) {
    threats.push(`⚠️ Опасное расширение файла: ${fileExt}`);
    riskScore += 30;
    if (threatLevel === 'clean') threatLevel = 'suspicious';
  }
  
  if (binaryAnalysis.isExecutable) {
    threats.push('⚠️ Исполняемый файл (PE format)');
    riskScore += 50;
    if (threatLevel === 'clean') threatLevel = 'high';
  }
  
  if (contentAnalysis.riskScore > 0) {
    threats.push(`🔍 Подозрительные паттерны в коде: ${contentAnalysis.riskScore}% риск`);
    riskScore += contentAnalysis.riskScore;
  }
  
  // Определяем финальный уровень угрозы
  if (riskScore >= 100) {
    threatLevel = 'malicious';
  } else if (riskScore >= 70) {
    threatLevel = 'high';
  } else if (riskScore >= 40) {
    threatLevel = 'medium';
  } else if (riskScore >= 10) {
    threatLevel = 'low';
  }
  
  if (threats.length === 0) {
    threats.push('✅ Угроз не обнаружено');
  }

  
  return {
    filename: file.name,
    size: file.size,
    type: file.type,
    hashes: { md5, sha1, sha256 },
    threatLevel,
    threats,
    signatureMatch: signatureMatch || 'Не обнаружено',
    contentAnalysis,
    binaryAnalysis,
    riskScore: Math.min(riskScore, 100),
    timestamp: new Date().toISOString(),
    fileExtension: fileExt
  };
};

const analyzeFileContent = (content, filename) => {
  const suspiciousPatterns = [];
  let riskScore = 0;
  
  SUSPICIOUS_PATTERNS.forEach((pattern) => {
    const matches = content.match(pattern);
    if (matches) {
      const description = getPatternDescription(pattern, filename);
      suspiciousPatterns.push({
        pattern: pattern.toString(),
        matches: matches.length,
        description: description
      });
      
      // Вес паттерна зависит от его опасности
      let patternWeight = 2;
      if (pattern.toString().includes('eval') || pattern.toString().includes('exec')) {
        patternWeight = 5;
      } else if (pattern.toString().includes('base64') || pattern.toString().includes('shell')) {
        patternWeight = 4;
      } else if (pattern.toString().includes('MZ') || pattern.toString().includes('PE')) {
        patternWeight = 10;
      }
      
      riskScore += Math.min(matches.length * patternWeight, 20);
    }
  });
  
  return { 
    suspiciousPatterns, 
    riskScore: Math.min(riskScore, 100) 
  };
};

const analyzeUrl = (url) => {
  let threatLevel = 'clean';
  let threats = [];
  let riskScore = 0;
  
  // Проверка паттернов в URL
  MALICIOUS_URL_PATTERNS.forEach(pattern => {
    if (pattern.test(url)) {
      threats.push(`Подозрительный паттерн в URL: ${pattern}`);
      riskScore += 20;
    }
  });
  
  // Проверка длины URL
  if (url.length > 200) {
    threats.push('URL слишком длинный, возможно фишинг');
    riskScore += 10;
  }
  
  // Проверка на IP-адрес вместо домена
  const ipPattern = /https?:\/\/(\d{1,3}\.){3}\d{1,3}/;
  if (ipPattern.test(url)) {
    threats.push('URL использует IP-адрес вместо доменного имени');
    riskScore += 15;
  }
  
  // Проверка на нестандартные порты
  const suspiciousPortPattern = /:\d{4,5}/;
  if (suspiciousPortPattern.test(url)) {
    threats.push('URL использует нестандартный порт');
    riskScore += 5;
  }
  
  // Определение уровня угрозы
  if (riskScore > 50) {
    threatLevel = 'high';
  } else if (riskScore > 25) {
    threatLevel = 'medium';
  } else if (riskScore > 0) {
    threatLevel = 'low';
  }
  
  if (threats.length === 0) {
    threats.push('Угроз не обнаружено');
  }
  
  return {
    url,
    threatLevel,
    threats,
    riskScore: Math.min(riskScore, 100),
    timestamp: new Date().toISOString()
  };
};

const getPatternDescription = (pattern, filename) => {
  const descriptions = {
    'eval': 'Опасная функция eval - выполнение произвольного кода',
    'exec': 'Выполнение системных команд',
    'base64_decode': 'Декодирование base64 - возможна обфускация кода',
    'shell_exec': 'Выполнение shell команд',
    'system': 'Системные вызовы',
    'passthru': 'Выполнение внешних программ',
    'phpinfo': 'Информация о PHP конфигурации',
    'document.write': 'Динамическая запись в документ',
    'innerHTML': 'Динамическое изменение HTML',
    'fromCharCode': 'Создание строк из кодов символов',
    'MZ': 'Исполняемый файл Windows (MZ header)',
    'PE': 'Исполняемый файл Windows (PE header)',
    'Invoke-Expression': 'PowerShell команда выполнения выражений',
    'DownloadString': 'Загрузка и выполнение кода из сети',
    'malware': 'Упоминание malware в коде',
    'trojan': 'Упоминание trojan в коде',
    'virus': 'Упоминание virus в коде'
  };
  
  for (const [key, desc] of Object.entries(descriptions)) {
    if (pattern.toString().includes(key)) {
      return desc;
    }
  }
  
  return 'Подозрительный паттерн кода';
};


// export const addVirusSignatures = (newSignatures) => {
//   Object.assign(VIRUS_SIGNATURES, newSignatures);
//   return Object.keys(VIRUS_SIGNATURES).length;
// };


// export const getVirusSignatures = () => {
//   return {
//     count: Object.keys(VIRUS_SIGNATURES).length,
//     signatures: VIRUS_SIGNATURES
//   };
// };


// export const clearVirusSignatures = () => {
//   const count = Object.keys(VIRUS_SIGNATURES).length;
//   VIRUS_SIGNATURES = {
//     '44d88612fea8a8f36de82e1278abb02f': 'EICAR-Test-File',
//     '3395856ce81f2b7382dee72602f798b642f14140': 'EICAR-Test-File'
//   };

//   return count;
// };

