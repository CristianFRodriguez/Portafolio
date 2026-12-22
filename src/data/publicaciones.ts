import pub1Image from "@/assets/pub-1.png";
import pub2Image from "@/assets/pub-2.png";
import pub3Image from "@/assets/pub-3.png";
import pub4Image from "@/assets/pub-4.png";
import pub5Image from "@/assets/pub-5.png";
import pub6Image from "@/assets/pub-6.png";
import pub7Image from "@/assets/pub-7.png";
import pub8Image from "@/assets/pub-8.png";
import pub9Image from "@/assets/pub-9.png";
import pub10Image from "@/assets/pub-10.png";
import pub11Image from "@/assets/pub-11.png";
import pub12Image from "@/assets/pub-12.png";
import pub13Image from "@/assets/pub-13.png";


export interface Publication {
  id: string;
  title: string;
  journal: string;
  year: number;
  type: "Journal Article" | "Review Article" | "Conference Paper";
  summary: string;
  tags: string[];
  image?: string;
  link: string;
}

export const publicationsData: Publication[] = [
  {
    id: "pub-16",
    title: "From Physiology to Bioheat Simulation: A Data-Driven Framework for Core Temperature Initialization",
    journal: "Heat Transfer, Vol. 55, No. 8, pp. 5198-5228 (Wiley)",
    year: 2026,
    type: "Journal Article",
    summary:
      "Bioheat simulations usually start from a fixed core body temperature. This work builds a database from 72 published studies covering sex, age group, athletic status and environmental exposure, uses statistical resampling and bootstrap-based simulation to capture variability between individuals, and feeds those distributions as initial conditions into a three-layer skin bioheat model in COMSOL Multiphysics.",
    tags: ["Computational Modeling", "Statistics", "Bioheat"],
    link: "https://doi.org/10.1002/htj.70364",
  },
  {
    id: "pub-15",
    title:
      "High-Throughput Microfluidic Synthesis of Biocompatible Carbon-Dot-Loaded Liposomes: Geometry-Dependent Encapsulation and CFD Analysis of Mixing",
    journal: "ACS Omega, Vol. 11, No. 20, pp. 29654-29682 (ACS)",
    year: 2026,
    type: "Journal Article",
    summary:
      "Compares four PMMA micromixer geometries for producing liposomes loaded with carbon dots. The flow rate ratio was the dominant parameter, and the Chambers device performed best, with encapsulation efficiencies approaching 90%. Experimental mixing profiles were compared with COMSOL Multiphysics simulations.",
    tags: ["Microfluidics", "Computational Modeling", "Nanomaterials & Biomaterials"],
    link: "https://doi.org/10.1021/acsomega.5c13301",
  },
  {
    id: "pub-14",
    title: "From Words to Frameworks: Transformer Models for Metal–Organic Framework Design in Nanotheranostics",
    journal: "Journal of Nanotheranostics, Vol. 7, No. 1, p. 3 (MDPI)",
    year: 2026,
    type: "Review Article",
    summary:
      "Reviews how Transformer-based artificial intelligence models, including MOFormer, MOFNet, MOFTransformer and Uni-MOF, are used to design and optimize metal–organic frameworks for nanotheranostics, and how graph-based and sequence-based representations encode their topology and composition.",
    tags: ["Artificial Intelligence", "Transformers", "Nanomaterials & Biomaterials"],
    link: "https://doi.org/10.3390/jnt7010003",
  },
  {
    id: "pub-1",
    title:
      "A mathematical phase field model predicts superparamagnetic nanoparticle accelerated fusion of HeLa spheroids for field guided biofabrication",
    journal: "Scientific Reports, Vol. 15, No. 1, p. 19765 (Nature)",
    year: 2025,
    type: "Journal Article",
    summary:
      "In vitro tissue models are crucial for regenerative medicine, drug discovery, and the reduction of animal testing. 3D bioprinting, particularly when utilizing magnetic manipulation of cell spheroids, provides precise control over tissue architecture. However, existing mathematical models lack the precision to capture the interplay between biological dynamics and magnetic forces during spheroid fusion. This study developed and validated a novel mathematical model that simulates magnetically assisted spheroid fusion, taking into account cell migration, adhesion, and the effects of external magnetic fields. The model integrates principles of cell mechanics, fluid dynamics, and magnetostatics, implemented in COMSOL Multiphysics. Experimental validation used HeLa cell spheroids bioprinted with superparamagnetic iron oxide nanoparticles (SPIONs).",
    tags: ["Computational Modeling", "Microfluidics", "Magnetic Systems", "Nanomaterials & Biomaterials"],
    image: pub1Image,
    link: "https://www.nature.com/articles/s41598-025-04495-2",
  },
  {
    id: "pub-2",
    title:
      "Magnetoliposomes for nanomedicine: synthesis, characterization, and applications in drug, gene, and peptide delivery",
    journal: "Expert Opinion on Drug Delivery (Taylor & Francis)",
    year: 2025,
    type: "Review Article",
    summary:
      "Magnetoliposomes represent a transformative advancement in nanomedicine by integrating magnetic nanoparticles with liposomal structures, creating multifunctional delivery platforms that overcome key limitations of conventional drug carriers. These hybrid systems enable precision targeting through external magnetic fields, controlled release via magnetic hyperthermia, and real-time theranostic capabilities, offering unprecedented spatiotemporal control over therapeutic administration.",
    tags: ["Magnetic Systems", "Nanomaterials & Biomaterials"],
    image: pub2Image,
    link: "https://www.tandfonline.com/doi/abs/10.1080/17425247.2025.2506829",
  },
  {
    id: "pub-3",
    title: "Nanotheranostics revolutionizing gene therapy: emerging applications in gene delivery enhancement",
    journal: "Journal of Nanotheranostics, Vol. 6, No. 2, p. 10 (MDPI)",
    year: 2025,
    type: "Review Article",
    summary:
      "Nanotheranostics—where nanoscale materials serve both diagnostic and therapeutic functions—are rapidly transforming gene therapy by tackling critical delivery challenges. This review explores the design and engineering of various nanoparticle systems (lipid-based, polymeric, inorganic, and hybrid) to enhance stability, targeting, and endosomal escape of genetic payloads. We discuss how real-time imaging capabilities integrated into these platforms enable precise localization and controlled release of genes, improving treatment efficacy while reducing off-target effects. Key strategies to overcome delivery barriers (such as proton sponge effect and photothermal disruption) and to achieve nuclear localization are highlighted, along with recent advances in stimuli-responsive systems that facilitate spatiotemporal control of gene expression. Clinical trials and preclinical studies demonstrate the expanding role of nanotheranostics in managing cancer, inherited disorders, and cardiovascular and neurological diseases. We further address regulatory and manufacturing hurdles that must be overcome for the widespread clinical adoption of nanoparticle-based gene therapies. By synthesizing recent progress and ongoing challenges, this review underscores the transformative potential of nanotheranostics for effective, targeted, and image-guided gene delivery.",
    tags: ["Nanomaterials & Biomaterials"],
    image: pub3Image,
    link: "https://www.mdpi.com/2624-845X/6/2/10",
  },
  {
    id: "pub-4",
    title:
      "Design, characterization, and evaluation of textile systems and coatings for sports use: applications in the design of High-Thermal comfort wearables",
    journal: "ACS Omega, Vol. 9, No. 50, pp. 49143-49162 (ACS)",
    year: 2024,
    type: "Journal Article",
    summary:
      "Exposure to high temperatures during indoor and outdoor activities increases the risk of heat-related illness such as cramps, rashes, and heatstroke (HS). Fatal cases of HS are ten times more common than serious cardiac episodes in sporting scenarios, with untreated cases leading to mortality rates as high as 80%. Enhancing thermal comfort can be achieved through heat loss in enclosed spaces and the human body, utilizing heat transfer mechanisms such as radiation, conduction, convection, and evaporation, which do not require initial energy input. Among these, two primary mechanisms are commonly employed in the textile industry to enhance passive cooling: radiation and conduction. The radiation approach encompasses two aspects: (1) reflecting solar spectrum (SS) wavelengths and (2) transmitting and emitting in the atmospheric window (AW). ",
    tags: ["Computational Modeling", "Nanomaterials & Biomaterials"],
    image: pub4Image,
    link: "https://pubs.acs.org/doi/full/10.1021/acsomega.4c05600",
  },
  {
    id: "pub-5",
    title:
      "Redefining vascular repair: revealing cellular responses on PEUU—gelatin electrospun vascular grafts for endothelialization and immune responses on in vitro models",
    journal: "Frontiers in Bioengineering and Biotechnology, Vol. 12 (Frontiers)",
    year: 2024,
    type: "Journal Article",
    summary:
      "Tissue-engineered vascular grafts (TEVGs) poised for regenerative applications are central to effective vascular repair, with their efficacy being significantly influenced by scaffold architecture and the strategic distribution of bioactive molecules either embedded within the scaffold or elicited from responsive tissues. Despite substantial advancements over recent decades, a thorough understanding of the critical cellular dynamics for clinical success remains to be fully elucidated. Graft failure, often ascribed to thrombogenesis, intimal hyperplasia, or calcification, is predominantly linked to improperly modulated inflammatory reactions. The orchestrated behavior of repopulating cells is crucial for both initial endothelialization and the subsequent differentiation of vascular wall stem cells into functional phenotypes. This necessitates the TEVG to provide an optimal milieu wherein immune cells can promote early angiogenesis and cell recruitment, all while averting persistent inflammation. In this study, we present an innovative TEVG designed to enhance cellular responses by integrating a physicochemical gradient through a multilayered structure utilizing synthetic (poly (ester urethane urea), PEUU) and natural polymers (Gelatin B), thereby modulating inflammatory reactions. The luminal surface is functionalized with a four-arm polyethylene glycol (P4A) to mitigate thrombogenesis, while the incorporation of adhesive peptides (RGD/SV) fosters the adhesion and maturation of functional endothelial cells.",
    tags: ["Computational Modeling", "Nanomaterials & Biomaterials"],
    image: pub5Image,
    link: "https://www.frontiersin.org/journals/bioengineering-and-biotechnology/articles/10.3389/fbioe.2024.1410863/full",
  },
  {
    id: "pub-6",
    title:
      "Zweifach\u2013fung microfluidic device for efficient microparticle separation: cost-effective fabrication using CO2 laser-ablated PMMA",
    journal: "Micromachines, Vol. 15, No. 7, p. 932 (MDPI)",
    year: 2024,
    type: "Journal Article",
    summary:
      "Microfluidic separators play a pivotal role in the biomedical and chemical industries by enabling precise fluid manipulations. Traditional fabrication of these devices typically requires costly cleanroom facilities, which limits their broader application. This study introduces a novel microfluidic device that leverages the passive Zweifach\u2013Fung principle to overcome these financial barriers. Through Lagrangian computational simulations, we optimized an eleven-channel Zweifach\u2013Fung configuration that achieved a perfect 100% recall rate for particles following a specified normal distribution. Experimental evaluations determined 2 mL/h as the optimal total flow rate (TFR), under which the device showcased exceptional performance enhancements in precision and recall for micrometer-sized particles, achieving an overall accuracy of 94% \u00B1 3%. Fabricated using a cost-effective, non-cleanroom method, this approach represents a significant shift from conventional practices, dramatically reducing production costs while maintaining high operational efficacy. The cost of each chip is less than USD 0.90 cents and the manufacturing process takes only 15 min. The development of this device not only makes microfluidic technology more accessible but also sets a new standard for future advancements in the field",
    tags: ["Computational Modeling", "Microfluidics", "Nanomaterials & Biomaterials"],
    image: pub6Image,
    link: "https://www.mdpi.com/2072-666X/15/7/932",
  },
  {
    id: "pub-7",
    title:
      "Enhancing magnetic micro-and nanoparticle separation with a cost-effective microfluidic device fabricated by laser ablation of PMMA",
    journal: "Micromachines, Vol. 15, No. 8, p. 1057 (MDPI)",
    year: 2024,
    type: "Journal Article",
    summary:
      "Superparamagnetic iron oxide micro- and nanoparticles have significant applications in biomedical and chemical engineering. This study presents the development and evaluation of a novel low-cost microfluidic device for the purification and hyperconcentration of these magnetic particles. The device, fabricated using laser ablation of polymethyl methacrylate (PMMA), leverages precise control over fluid dynamics to efficiently separate magnetic particles from non-magnetic ones. We assessed the device's performance through Multiphysics simulations and empirical tests, focusing on the separation of magnetite nanoparticles from blue carbon dots and magnetite microparticles from polystyrene microparticles at various total flow rates (TFRs). For nanoparticle separation, the device achieved a recall of up to 93.3 \u00B1 4% and a precision of 95.9 \u00B1 1.2% at an optimal TFR of 2 mL/h, significantly outperforming previous models, which only achieved a 50% recall. Microparticle separation demonstrated an accuracy of 98.1 \u00B1 1% at a TFR of 2 mL/h in both simulations and experimental conditions. The Lagrangian model effectively captured the dynamics of magnetite microparticle separation from polystyrene microparticles, with close agreement between simulated and experimental results. Our findings underscore the device's robust capability in distinguishing between magnetic and non-magnetic particles at both micro- and nanoscales. This study highlights the potential of low-cost, non-cleanroom manufacturing techniques to produce high-performance microfluidic devices, thereby expanding their accessibility and applicability in various industrial and research settings. The integration of a continuous magnet, as opposed to segmented magnets in previous designs, was identified as a key factor in enhancing magnetic separation efficiency.",
    tags: ["Computational Modeling", "Microfluidics", "Magnetic Systems", "Nanomaterials & Biomaterials"],
    image: pub7Image,
    link: "https://www.mdpi.com/2072-666X/15/8/1057",
  },
  {
    id: "pub-8",
    title: "The impact of yeast encapsulation in wort fermentation and beer flavor profile",
    journal: "Polymers, Vol. 15, No. 7, p. 1742 (MDPI)",
    year: 2023,
    type: "Journal Article",
    summary:
      "The food and beverage industry is constantly evolving, and consumers are increasingly searching for premium products that not only offer health benefits but a pleasant taste. A viable strategy to accomplish this is through the altering of sensory profiles through encapsulation of compounds with unique flavors. We used this approach here to examine how brewing in the presence of yeast cells encapsulated in alginate affected the sensory profile of beer wort. Initial tests were conducted for various combinations of sodium alginate and calcium chloride concentrations. Mechanical properties (i.e., breaking force and elasticity) and stability of the encapsulates were then considered to select the most reliable encapsulating formulation to conduct the corresponding alcoholic fermentations. Yeast cells were then encapsulated using 3% (w/v) alginate and 0.1 M calcium chloride as a reticulating agent. Fourteen-day fermentations with this encapsulating formulation involved a Pilsen malt-based wort and four S. cerevisiae strains, three commercially available and one locally isolated. The obtained beer was aged in an amber glass container for two weeks at 4 \u00B0C. The color, turbidity, taste, and flavor profile were measured and compared to similar commercially available products. Cell growth was monitored concurrently with fermentation, and the concentrations of ethanol, sugars, and organic acids in the samples were determined via high-performance liquid chromatography (HPLC). It was observed that encapsulation caused significant differences in the sensory profile between strains, as evidenced by marked changes in the astringency, geraniol, and capric acid aroma production. Three repeated batch experiments under the same conditions revealed that cell viability and mechanical properties decreased substantially, which might limit the reusability of encapsulates. In terms of ethanol production and substrate consumption, it was also observed that encapsulation improved the performance of the locally isolated strain.",
    tags: ["Computational Modeling", "Nanomaterials & Biomaterials"],
    image: pub8Image,
    link: "https://www.mdpi.com/2073-4360/15/7/1742",
  },
  {
    id: "pub-9",
    title: "Breaking the clean room barrier: exploring low-cost alternatives for microfluidic devices",
    journal: "Frontiers in Bioengineering and Biotechnology, Vol. 11 (Frontiers)",
    year: 2023,
    type: "Review Article",
    summary:
      "Microfluidics is an interdisciplinary field that encompasses both science and engineering, which aims to design and fabricate devices capable of manipulating extremely low volumes of fluids on a microscale level. The central objective of microfluidics is to provide high precision and accuracy while using minimal reagents and equipment. The benefits of this approach include greater control over experimental conditions, faster analysis, and improved experimental reproducibility. Microfluidic devices, also known as labs-on-a-chip (LOCs), have emerged as potential instruments for optimizing operations and decreasing costs in various of industries, including pharmaceutical, medical, food, and cosmetics. However, the high price of conventional prototypes for LOCs devices, generated in clean room facilities, has increased the demand for inexpensive alternatives. Polymers, paper, and hydrogels are some of the materials that can be utilized to create the inexpensive microfluidic devices covered in this article. In addition, we highlighted different manufacturing techniques, such as soft lithography, laser plotting, and 3D printing, that are suitable for creating LOCs. The selection of materials and fabrication techniques will depend on the specific requirements and applications of each individual LOC. This article aims to provide a comprehensive overview of the numerous alternatives for the development of low-cost LOCs to service industries such as pharmaceuticals, chemicals, food, and biomedicine.",
    tags: ["Microfluidics"],
    image: pub9Image,
    link: "https://www.frontiersin.org/journals/bioengineering-and-biotechnology/articles/10.3389/fbioe.2023.1176557/full",
  },
  {
    id: "pub-10",
    title: "Critique\u2013Simulation Apps",
    journal: "Education for Chemical Engineers, Vol. 42, pp. 88-89 (Elsevier)",
    year: 2023,
    type: "Journal Article",
    summary: "This critique discusses the simulation App of a bioreactor (Sartorius D-DCU 100 L) for cell culture, which was included in the article Laboratory-independent exploration of stirred bioreactors and their fluid dynamics by Stefan Seidel et al., Education for Chemical Engineers,.",
    tags: ["Computational Modeling"],
    image: pub10Image,
    link: "https://doi.org/10.1016/j.ece.2022.11.001",
  },
  {
    id: "pub-11",
    title:
      "Low-cost inertial microfluidic device for microparticle separation: A laser-Ablated PMMA lab-on-a-chip approach without a cleanroom",
    journal: "HardwareX, Vol. 16, p. e00493 (Elsevier)",
    year: 2023,
    type: "Journal Article",
    summary:
      "Although microparticles are frequently used in chemistry and biology, their effectiveness largely depends on the homogeneity of their particle size distribution. Microfluidic devices to separate and purify particles based on their size have been developed, but many require expensive cleanroom manufacturing processes. A cost-effective, passive microfluidic separator is presented, capable of efficiently sorting and purifying particles spanning the size range of 15 \u00B5m to 40 \u00B5m. Fabricated from Polymethyl Methacrylate (PMMA) substrates using laser ablation, this device circumvents the need for cleanroom facilities. Prior to fabrication, rigorous optimization of the device's design was carried out through computational simulations conducted in COMSOL Multiphysics. To gauge its performance, chitosan microparticles were employed as a test case. The results were notably promising, achieving a precision of 96.14 %. ",
    tags: ["Computational Modeling", "Microfluidics"],
    image: pub11Image,
    link: "https://www.sciencedirect.com/science/article/pii/S2468067223001001",
  },
  {
    id: "pub-12",
    title:
      "Magnetic torus microreactor as a novel device for sample treatment via solid-phase microextraction coupled to graphite furnace atomic absorption spectroscopy: A route for arsenic pre-concentration",
    journal: "Molecules, Vol. 27, No. 19, p. 6198 (MDPI)",
    year: 2022,
    type: "Journal Article",
    summary:
      "This work studied the feasibility of using a novel microreactor based on torus geometry to carry out a sample pretreatment before its analysis by graphite furnace atomic absorption. The miniaturized retention of total arsenic was performed on the surface of a magnetic sorbent material consisting of 6 mg of magnetite (Fe3O4) confined in a very small space inside (20.1 \u00B5L) a polyacrylate device filling an internal lumen (inside space). Using this geometric design, a simulation theoretical study demonstrated a notable improvement in the analyte adsorption process on the solid extractant surface. Compared to single-layer geometries, the torus microreactor geometry brought on flow turbulence within the liquid along the curvatures inside the device channels, improving the efficiency of analyte\u2013extractant contact and therefore leading to a high preconcentration factor. According to this design, the magnetic solid phase was held internally as a surface bed with the use of an 8 mm-diameter cylindric neodymium magnet, allowing the pass of a fixed volume of an arsenic aqueous standard solution. A preconcentration factor of up to 60 was found to reduce the typical \u201Ccharacteristic mass\u201D (as sensitivity parameter) determined by direct measurement from 53.66 pg to 0.88 pg, showing an essential improvement in the arsenic signal sensitivity by absorption atomic spectrometry. This methodology emulates a miniaturized micro-solid-phase extraction system for flow-through water pretreatment samples in chemical analysis before coupling to techniques that employ reduced sample volumes, such as graphite furnace atomic absorption spectroscopy.",
    tags: ["Computational Modeling", "Microfluidics", "Magnetic Systems", "Nanomaterials & Biomaterials"],
    image: pub12Image,
    link: "https://www.mdpi.com/1420-3049/27/19/6198",
  },
  {
    id: "pub-13",
    title: "In silico study of spheroids fusion through magnetic field gradients",
    journal:
      "2021 IEEE 2nd international congress of biomedical engineering and bioengineering (CI-IB&BI), pp. 1-9 (IEEE)",
    year: 2021,
    type: "Conference Paper",
    summary:
      "Performed in silico simulations of spheroid fusion under magnetic gradients, integrating cellular, field, and interface-level modeling to predict fusion dynamics.",
    tags: ["Computational Modeling", "Microfluidics", "Magnetic Systems"],
    image: pub13Image,
    link: "https://ieeexplore.ieee.org/document/9626089",
  },
];

export const publicationCount = publicationsData.length;
export const journalArticleCount = publicationsData.filter((p) => p.type !== "Conference Paper").length;
