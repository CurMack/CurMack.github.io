// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "My publications by categories in reversed chronological order. Full list on Google Scholar.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-service",
          title: "service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "news-our-paper-s2fusion-has-been-accepted-by-cvpr-2024-sparkles",
          title: 'Our paper S2Fusion has been accepted by CVPR 2024! :sparkles:',
          description: "",
          section: "News",},{id: "news-i-have-joined-vdi-in-24fall-as-a-cs-master-student",
          title: 'I have joined VDI in 24Fall as a CS Master student!',
          description: "",
          section: "News",},{id: "news-our-paper-human-x-has-been-accepted-by-iccv-2025-as-highlight-tada-tada-tada",
          title: 'Our paper Human-X has been accepted by ICCV 2025 as Highlight! :tada::tada::tada:',
          description: "",
          section: "News",},{id: "news-we-have-organized-iccv-2025-workshop-challenge-human-robot-scene-interaction-and-collaboration-raised-hands",
          title: 'We have organized ICCV 2025 Workshop Challenge “Human-Robot-Scene Interaction and Collaboration”! :raised_hands:',
          description: "",
          section: "News",},{id: "news-our-paper-vlm-rmd-has-been-accepted-by-iclr-2026-sparkles",
          title: 'Our paper VLM-RMD has been accepted by ICLR 2026! :sparkles:',
          description: "",
          section: "News",},{id: "news-our-paper-discoforcing-has-been-accepted-by-icml-2026-sparkles",
          title: 'Our paper DiscoForcing has been accepted by ICML 2026! :sparkles:',
          description: "",
          section: "News",},{id: "news-our-paper-dag-has-been-accepted-by-eccv-2026-sparkles",
          title: 'Our paper DAG has been accepted by ECCV 2026! :sparkles:',
          description: "",
          section: "News",},{id: "news-our-paper-arflow-has-been-accepted-by-acm-mm-2026-sparkles",
          title: 'Our paper ARFlow has been accepted by ACM MM 2026! :sparkles:',
          description: "",
          section: "News",},{id: "news-our-paper-humanoid-lla-has-been-accepted-by-iclr-2027-sparkles",
          title: 'Our paper Humanoid-LLA has been accepted by ICLR 2027! :sparkles:',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%69%6B%79%32%30%32%34@%73%68%61%6E%67%68%61%69%74%65%63%68.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/CurMack", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/kaiyang-ji-1023aa2aa", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=PyTLiM8AAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/KysonJi", "_blank");
        },
      },{
        id: 'social-zotero',
        title: 'Zotero',
        section: 'Socials',
        handler: () => {
          window.open("https://www.zotero.org/curmack", "_blank");
        },
      },];
