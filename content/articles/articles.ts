import type { Article } from "@/lib/types/article";
import fs from "node:fs";
import path from "node:path";
import { formationIaVideo } from "@/content/articles/posts/formation-ia-video";
import { higgsfieldVsKrea } from "@/content/articles/posts/higgsfield-vs-krea";
import { higgsfieldVsLuma } from "@/content/articles/posts/higgsfield-vs-luma";
import { higgsfieldVsPika } from "@/content/articles/posts/higgsfield-vs-pika";
import { higgsfieldVsHailuoMinimax } from "@/content/articles/posts/higgsfield-vs-hailuo-minimax";
import { dzineVsKreaImageIa } from "@/content/articles/posts/dzine-vs-krea-image-ia";
import { elevenlabsVsSunoAudioIa } from "@/content/articles/posts/elevenlabs-vs-suno-audio-ia";
import { nanoBanana3GuideComplet } from "@/content/articles/posts/nano-banana-3-guide-complet";
import { higgsfieldVsRunway } from "@/content/articles/posts/higgsfield-vs-runway";
import { higgsfieldVsOpenart } from "@/content/articles/posts/higgsfield-vs-openart";
import { higgsfieldVsFlora } from "@/content/articles/posts/higgsfield-vs-flora";
import { creerCourtMetrageIa2027 } from "@/content/articles/posts/creer-court-metrage-ia-2027";
import { promptImageIaCinema } from "@/content/articles/posts/prompt-image-ia-cinema";
import { videosIaJoliesMaisVides } from "@/content/articles/posts/videos-ia-jolies-mais-vides";
import { creerStoryboardIa } from "@/content/articles/posts/creer-storyboard-ia";
import { iaImageRealiste } from "@/content/articles/posts/ia-image-realiste";
import { creerPubliciteIa } from "@/content/articles/posts/creer-publicite-ia";
import { meilleursOutilsIaVideo } from "@/content/articles/posts/meilleurs-outils-ia-video";
import { personnageCoherentIa } from "@/content/articles/posts/personnage-coherent-ia";
import { workflowIaCreatif } from "@/content/articles/posts/workflow-ia-creatif";
import { creerFilmIa } from "@/content/articles/posts/creer-film-ia";
import { fluxLoraPubliciteLocale } from "@/content/articles/posts/flux-lora-publicite-locale";
import { klingRunwayMontageAds } from "@/content/articles/posts/kling-runway-montage-ads";
import { sdxlEtalonnerPeauLumiere } from "@/content/articles/posts/sdxl-etalonner-peau-lumiere";
import { ideogramTypographieAfficheCinema } from "@/content/articles/posts/ideogram-typographie-affiche-cinema";
import { sunoMusiquePubCourte } from "@/content/articles/posts/suno-musique-pub-courte";
import { elevenlabsVoiceoverPub } from "@/content/articles/posts/elevenlabs-voiceover-pub";
import { storyboardShotlistNotionIa } from "@/content/articles/posts/storyboard-shotlist-notion-ia";
import { stabilitePersonnageMultiPlans } from "@/content/articles/posts/stabilite-personnage-multi-plans";
import { workflowClientBriefLivraisonIa } from "@/content/articles/posts/workflow-client-brief-livraison-ia";
import { budgetRenduTempsCoutIa } from "@/content/articles/posts/budget-rendu-temps-cout-ia";
import { promptNegatifIaImagesPropres } from "@/content/articles/posts/prompt-negatif-ia-images-propres";
import { raccordContinuitePlansIa } from "@/content/articles/posts/raccord-continuite-plans-ia";
import { promptStructure4BlocsIa } from "@/content/articles/posts/prompt-structure-4-blocs-ia";
import { hook3SecondesVideoIa } from "@/content/articles/posts/hook-3-secondes-video-ia";
import { compositionCadrageImageIa } from "@/content/articles/posts/composition-cadrage-image-ia";
import { structure3ActesVideoIa } from "@/content/articles/posts/structure-3-actes-video-ia";
import { decrireLumierePromptIa } from "@/content/articles/posts/decrire-lumiere-prompt-ia";
import { portfolioCreationsIaQuiConvertit } from "@/content/articles/posts/portfolio-creations-ia-qui-convertit";
import { corrigerMainsYeuxDefautsAnatomiquesIa } from "@/content/articles/posts/corriger-mains-yeux-defauts-anatomiques-ia";
import { prolongerPlanIaAuDela5Secondes } from "@/content/articles/posts/prolonger-plan-ia-au-dela-5-secondes";
import { bibliothequePromptsReutilisables } from "@/content/articles/posts/bibliotheque-prompts-reutilisables";
import { genererImageIaGuideDebutant } from "@/content/articles/posts/generer-image-ia-guide-debutant";
import { meilleursGenerateursImagesIa2026 } from "@/content/articles/posts/meilleurs-generateurs-images-ia-2026";
import { dalleChatgptCreerImages } from "@/content/articles/posts/dalle-chatgpt-creer-images";
import { stableDiffusionDebutantDemarrer } from "@/content/articles/posts/stable-diffusion-debutant-demarrer";
import { creerVideoIaGratuit } from "@/content/articles/posts/creer-video-ia-gratuit";
import { veo3GenererVideosIa } from "@/content/articles/posts/veo-3-generer-videos-ia";
import { klingAiVideosCinematiques } from "@/content/articles/posts/kling-ai-videos-cinematiques";
import { videoCourteIaTiktokReelsShorts } from "@/content/articles/posts/video-courte-ia-tiktok-reels-shorts";
import { renduPelliculeGrainFilmIa } from "@/content/articles/posts/rendu-pellicule-grain-film-ia";
import { lumiereCinemaAmbiancesImagesIa } from "@/content/articles/posts/lumiere-cinema-ambiances-images-ia";
import { illustrationIaCreerPro } from "@/content/articles/posts/illustration-ia-creer-pro";
import { visuelsPublicitairesIaConvertissent } from "@/content/articles/posts/visuels-publicitaires-ia-convertissent";
import { creerLogoIaMethodeOutils } from "@/content/articles/posts/creer-logo-ia-methode-outils";
import { avatarsIaUgcPresentateurVirtuel } from "@/content/articles/posts/avatars-ia-ugc-presentateur-virtuel";
import { mockupsProduitIa } from "@/content/articles/posts/mockups-produit-ia";
import { lipSyncIaFaireParlerPersonnage } from "@/content/articles/posts/lip-sync-ia-faire-parler-personnage";
import { sousTitresAutomatiquesIaVideo } from "@/content/articles/posts/sous-titres-automatiques-ia-video";
import { leonardoAiImagesAssets } from "@/content/articles/posts/leonardo-ai-images-assets";
import { ideogramTexteLisibleImagesIa } from "@/content/articles/posts/ideogram-texte-lisible-images-ia";
import { pikaLumaAlternativesVideoIa } from "@/content/articles/posts/pika-luma-alternatives-video-ia";
import { genererModeles3dIa } from "@/content/articles/posts/generer-modeles-3d-ia";
import { inpaintingIaRetoucherImage } from "@/content/articles/posts/inpainting-ia-retoucher-image";
import { hailuoWanSeedanceVideoIa } from "@/content/articles/posts/hailuo-wan-seedance-video-ia";
import { recraftDesignVectorielIcones } from "@/content/articles/posts/recraft-design-vectoriel-icones";
import { kreaAiTempsReelUpscale } from "@/content/articles/posts/krea-ai-temps-reel-upscale";
import { magnificUpscalersIaAgrandirImage } from "@/content/articles/posts/magnific-upscalers-ia-agrandir-image";
import { doublageTraductionVideoIa } from "@/content/articles/posts/doublage-traduction-video-ia";
import { clipMusicalIa } from "@/content/articles/posts/clip-musical-ia";
import { visuelsReseauxSociauxIaMois } from "@/content/articles/posts/visuels-reseaux-sociaux-ia-mois";
import { portraitsIaPhotoProfilLinkedin } from "@/content/articles/posts/portraits-ia-photo-profil-linkedin";
import { photosProduitIaShooting } from "@/content/articles/posts/photos-produit-ia-shooting";
import { imagesAbstraitesIa } from "@/content/articles/posts/images-abstraites-ia";
import { illustrationCinemaConceptArtIa } from "@/content/articles/posts/illustration-cinema-concept-art-ia";
import { imagesCinemaIaSceneFilm } from "@/content/articles/posts/images-cinema-ia-scene-film";
import { filmIaGratuitCourtMetrage } from "@/content/articles/posts/film-ia-gratuit-court-metrage";
import { runwayGuideVideoIa } from "@/content/articles/posts/runway-guide-video-ia";
import { soraOpenaiCreerVideos } from "@/content/articles/posts/sora-openai-creer-videos";
import { meilleursSitesVideoIaGratuits } from "@/content/articles/posts/meilleurs-sites-video-ia-gratuits";
import { midjourneyVsFluxVsDalle } from "@/content/articles/posts/midjourney-vs-flux-vs-dalle";
import { googleImagenNanoBananaPhotorealisme } from "@/content/articles/posts/google-imagen-nano-banana-photorealisme";
import { midjourneyDebutantPremiereImage } from "@/content/articles/posts/midjourney-debutant-premiere-image";
import { creerImagesIaGratuitOutils } from "@/content/articles/posts/creer-images-ia-gratuit-outils";
import { changerStyleImageIa } from "@/content/articles/posts/changer-style-image-ia";
import { detourerSupprimerFondIa } from "@/content/articles/posts/detourer-supprimer-fond-ia";
import { restaurerColoriserPhotoIa } from "@/content/articles/posts/restaurer-coloriser-photo-ia";
import { upscaleVideoIa } from "@/content/articles/posts/upscale-video-ia";
import { controlnetPosesControlerComposition } from "@/content/articles/posts/controlnet-poses-controler-composition";
import { seedCfgStepsReglagesImageIa } from "@/content/articles/posts/seed-cfg-steps-reglages-image-ia";
import { loraEntrainerStyleVisage } from "@/content/articles/posts/lora-entrainer-style-visage";
import { ponderationPromptPoidsMots } from "@/content/articles/posts/ponderation-prompt-poids-mots";
import { promptMidjourneyParametres } from "@/content/articles/posts/prompt-midjourney-parametres";
import { banqueStylesVisuelsIa } from "@/content/articles/posts/banque-styles-visuels-ia";
import { gagnerArgentIaCreativeModeles } from "@/content/articles/posts/gagner-argent-ia-creative-modeles";
import { devenirFreelanceCreationIa } from "@/content/articles/posts/devenir-freelance-creation-ia";
import { fixerPrixCreationIaGrille } from "@/content/articles/posts/fixer-prix-creation-ia-grille";
import { trouverPremiersClientsCreationIa } from "@/content/articles/posts/trouver-premiers-clients-creation-ia";
import { automatiserProductionContenuIa } from "@/content/articles/posts/automatiser-production-contenu-ia";
import { batchProduireVisuelsCoherentsSerie } from "@/content/articles/posts/batch-produire-visuels-coherents-serie";
import { detecterImageGenereeIa } from "@/content/articles/posts/detecter-image-generee-ia";
import { universVisuelMarqueIa } from "@/content/articles/posts/univers-visuel-marque-ia";
import { midjourneyV81MiseAJour } from "@/content/articles/posts/midjourney-v8-1-mise-a-jour";
import { runwaySeedance2FastAleph2 } from "@/content/articles/posts/runway-seedance-2-fast-aleph-2";
import { comfyuiWorkflowNodalDebutant } from "@/content/articles/posts/comfyui-workflow-nodal-debutant";
import { screenweaverScenarioStoryboardIa } from "@/content/articles/posts/screenweaver-scenario-storyboard-ia";
import { ecrireScenarioIaMethodeOutils } from "@/content/articles/posts/ecrire-scenario-ia-methode-outils";
import { adobeFireflyAndroidImagenVeo } from "@/content/articles/posts/adobe-firefly-android-imagen-veo";
import { krea2Images2Secondes } from "@/content/articles/posts/krea-2-images-2-secondes";
import { imageToVideoIaMethode } from "@/content/articles/posts/image-to-video-ia-methode";
import { higgsfieldCreativeOsJuin2026 } from "@/content/articles/posts/higgsfield-creative-os-juin-2026";
import { elevenlabsMusicV2StableAudioSuno } from "@/content/articles/posts/elevenlabs-music-v2-stable-audio-suno";
import { focaleObjectifPromptIa } from "@/content/articles/posts/focale-objectif-prompt-ia";
import { lumaRay32ControleVideoIa } from "@/content/articles/posts/luma-ray-3-2-controle-video-ia";
import { lumaSkillsWorkflowReutilisable } from "@/content/articles/posts/luma-skills-workflow-reutilisable";
import { glossaireIaCreativeTermes } from "@/content/articles/posts/glossaire-ia-creative-termes";
import { kling3TurboOmniJuin2026 } from "@/content/articles/posts/kling-3-turbo-omni-juin-2026";
import { combienCouteIaCreativeMois } from "@/content/articles/posts/combien-coute-ia-creative-mois";
import { grokImagineVideo15Juin2026 } from "@/content/articles/posts/grok-imagine-video-1-5-juin-2026";
import { minimaxHubCreationVideoIa } from "@/content/articles/posts/minimax-hub-creation-video-ia";
import { monterVideoIaCapcutDavinci } from "@/content/articles/posts/monter-video-ia-capcut-davinci";
import { videoIaGuideComplet } from "@/content/articles/posts/video-ia-guide-complet";
import { imageIaGuideComplet } from "@/content/articles/posts/image-ia-guide-complet";
import { promptIaGuideComplet } from "@/content/articles/posts/prompt-ia-guide-complet";
import { seedance25VideoIa30Secondes } from "@/content/articles/posts/seedance-2-5-video-ia-30-secondes";
import { geminiImagesPersonnaliseesDonneesGoogle } from "@/content/articles/posts/gemini-images-personnalisees-donnees-google";
import { pourquoiVideosIaAirFaux } from "@/content/articles/posts/pourquoi-videos-ia-air-faux";
import { promptsVideoIa50Exemples } from "@/content/articles/posts/prompts-video-ia-50-exemples";
import { agenceVideoIaLancer } from "@/content/articles/posts/agence-video-ia-lancer";
import { veo3VsSoraComparatif } from "@/content/articles/posts/veo-3-vs-sora-comparatif";
import { chaineYoutubeAutomatiseeIa } from "@/content/articles/posts/chaine-youtube-automatisee-ia";
import { creerVideoYoutubeIa } from "@/content/articles/posts/creer-video-youtube-ia";
import { promptVeo3Exemples } from "@/content/articles/posts/prompt-veo-3-exemples";
import { creerPlanVideoIaImaginode } from "@/content/articles/posts/creer-plan-video-ia-imaginode";
import { videoIaPourEntreprise } from "@/content/articles/posts/video-ia-pour-entreprise";
import { heygenGuideAvatars } from "@/content/articles/posts/heygen-guide-avatars";
import { elevenlabsGuideComplet } from "@/content/articles/posts/elevenlabs-guide-complet";
import { sunoGuideComplet } from "@/content/articles/posts/suno-guide-complet";
import { vendreVideosIa } from "@/content/articles/posts/vendre-videos-ia";
import { klingVsRunwayComparatif } from "@/content/articles/posts/kling-vs-runway-comparatif";
import { promptsKlingExemples } from "@/content/articles/posts/prompts-kling-exemples";
import { scriptVideoChatgpt } from "@/content/articles/posts/script-video-chatgpt";
import { influenceurVirtuelIa } from "@/content/articles/posts/influenceur-virtuel-ia";
import { voixOffIaGuide } from "@/content/articles/posts/voix-off-ia-guide";
import { decouperVideoLongueShortsIa } from "@/content/articles/posts/decouper-video-longue-shorts-ia";
import { photoCulinaireIaRestaurant } from "@/content/articles/posts/photo-culinaire-ia-restaurant";
import { videoIaImmobilier } from "@/content/articles/posts/video-ia-immobilier";
import { midjourneyVideoGuide } from "@/content/articles/posts/midjourney-video-guide";
import { ugcIaPourMarques } from "@/content/articles/posts/ugc-ia-pour-marques";
import { capcutIaFonctions } from "@/content/articles/posts/capcut-ia-fonctions";
import { musiqueIaDroitsVideos } from "@/content/articles/posts/musique-ia-droits-videos";
import { tiktokFormatsVideoIaViraux } from "@/content/articles/posts/tiktok-formats-video-ia-viraux";
import { apprendreIaCreativeParcours } from "@/content/articles/posts/apprendre-ia-creative-parcours";
import { vendrePromptsTemplatesIa } from "@/content/articles/posts/vendre-prompts-templates-ia";
import { synthesiaVsHeygen } from "@/content/articles/posts/synthesia-vs-heygen";
import { festivalsFilmsIa } from "@/content/articles/posts/festivals-films-ia";
import { decorsCinemaIa } from "@/content/articles/posts/decors-cinema-ia";
import { acteursIaCastingVirtuel } from "@/content/articles/posts/acteurs-ia-casting-virtuel";
import { vfxIaEffetsSpeciaux } from "@/content/articles/posts/vfx-ia-effets-speciaux";
import { animatiqueIaMethode } from "@/content/articles/posts/animatique-ia-methode";
import { mascotteMarqueIa } from "@/content/articles/posts/mascotte-marque-ia";
import { videoProduitEcommerceIa } from "@/content/articles/posts/video-produit-ecommerce-ia";
import { videosFormationEnLigneIa } from "@/content/articles/posts/videos-formation-en-ligne-ia";
import { bandeAnnonceIa } from "@/content/articles/posts/bande-annonce-ia";
import { courtMetrageIaNiveauFestival } from "@/content/articles/posts/court-metrage-ia-niveau-festival";
import { fluxGuideComplet } from "@/content/articles/posts/flux-guide-complet";
import { iaCommunityManager } from "@/content/articles/posts/ia-community-manager";
import { videoPubliciteLocaleIa } from "@/content/articles/posts/video-publicite-locale-ia";
import { afficheFilmIa } from "@/content/articles/posts/affiche-film-ia";
import { grokImagineGuide } from "@/content/articles/posts/grok-imagine-guide";
import { higgsfieldGuide } from "@/content/articles/posts/higgsfield-guide";
import { udioVsSuno } from "@/content/articles/posts/udio-vs-suno";
import { bruitagesSoundDesignIa } from "@/content/articles/posts/bruitages-sound-design-ia";
import { montageAutomatiqueIa } from "@/content/articles/posts/montage-automatique-ia";
import { promptsSunoStyles } from "@/content/articles/posts/prompts-suno-styles";
import { promptsPhotoProduit } from "@/content/articles/posts/prompts-photo-produit";
import { monetisationYoutubeContenuIa } from "@/content/articles/posts/monetisation-youtube-contenu-ia";
import { carrouselInstagramIa } from "@/content/articles/posts/carrousel-instagram-ia";
import { videoIaSansFiligrane } from "@/content/articles/posts/video-ia-sans-filigrane";
import { videoIaLongueDuree } from "@/content/articles/posts/video-ia-longue-duree";
import { animerPhotoIa } from "@/content/articles/posts/animer-photo-ia";
import { seedanceGuide } from "@/content/articles/posts/seedance-guide";
import { freepikMagnificSpacesAvis } from "@/content/articles/posts/freepik-magnific-spaces-avis";
import { meilleursOutilsStoryboardIa } from "@/content/articles/posts/meilleurs-outils-storyboard-ia";
import { alternativesStoryboarder } from "@/content/articles/posts/alternatives-storyboarder";
import { storyboardIaGratuitTutoriel } from "@/content/articles/posts/storyboard-ia-gratuit-tutoriel";
import { alternativesSora } from "@/content/articles/posts/alternatives-sora";
import { scriptToVideoIaTutoriel } from "@/content/articles/posts/script-to-video-ia-tutoriel";
import { meilleuresPlateformesIaToutEnUn } from "@/content/articles/posts/meilleures-plateformes-ia-tout-en-un";
import { alternativesBoords } from "@/content/articles/posts/alternatives-boords";
import { openartAvis } from "@/content/articles/posts/openart-avis";
import { seedanceVsVeo } from "@/content/articles/posts/seedance-vs-veo";
import { kreaAiAvis } from "@/content/articles/posts/krea-ai-avis";
import { dreaminaVsCapcut } from "@/content/articles/posts/dreamina-vs-capcut";
import { midjourneyAvis2026 } from "@/content/articles/posts/midjourney-avis-2026";
import { pikaAvis } from "@/content/articles/posts/pika-avis";
import { alternativesGratuitesMidjourney } from "@/content/articles/posts/alternatives-gratuites-midjourney";
import { midjourneyVsNanoBanana } from "@/content/articles/posts/midjourney-vs-nano-banana";
import { leonardoAiAvis2026 } from "@/content/articles/posts/leonardo-ai-avis-2026";
import { robotsTxtEntrainementIaCreateurs } from "@/content/articles/posts/robots-txt-entrainement-ia-createurs";
import { chatgptImages26Gif } from "@/content/articles/posts/chatgpt-images-2-6-gif";
import { openartVsLeonardo } from "@/content/articles/posts/openart-vs-leonardo";
import { pikaVsPixverse } from "@/content/articles/posts/pika-vs-pixverse";
import { alternativesHeygenGratuit } from "@/content/articles/posts/alternatives-heygen-gratuit";
import { deepfakeCreateurDroit } from "@/content/articles/posts/deepfake-createur-droit";
import { pikaH3FlexDisponiblePikaArt } from "@/content/articles/posts/pika-h3-flex-disponible-pika-art";
import { instagramEditsMacMcpAgentsIa } from "@/content/articles/posts/instagram-edits-mac-mcp-agents-ia";
import { physicl10MillionsMonde3dRobots } from "@/content/articles/posts/physicl-10-millions-monde-3d-robots";
import { metaMuseVoixAvatarsTempsReel } from "@/content/articles/posts/meta-muse-voix-avatars-temps-reel";
import { olmPokemonIaColorisationTroisImages } from "@/content/articles/posts/olm-pokemon-ia-colorisation-trois-images";
import { apprendreEcrireScenario } from "@/content/articles/posts/apprendre-ecrire-scenario";
import { adobeCreateursIaResultatPresque } from "@/content/articles/posts/adobe-createurs-ia-resultat-presque";
import { openaiUpworkFreelancesIaVideo } from "@/content/articles/posts/openai-upwork-freelances-ia-video";
import { elevenlabsScribeV3SousTitresVideo } from "@/content/articles/posts/elevenlabs-scribe-v3-sous-titres-video";
import { nectarCreatorAgentMarquesCreateurs } from "@/content/articles/posts/nectar-creator-agent-marques-createurs";
import { photoshopRelightEclairageIaPhoto } from "@/content/articles/posts/photoshop-relight-eclairage-ia-photo";
import { higgsfieldGpuLouerCarteGraphiqueIa } from "@/content/articles/posts/higgsfield-gpu-louer-carte-graphique-ia";
import { fireflyModelesPartenairesUsageCommercial } from "@/content/articles/posts/firefly-modeles-partenaires-usage-commercial";
import { photaLabsPhotosIaRessemblance } from "@/content/articles/posts/phota-labs-photos-ia-ressemblance";
import { toneVoixIaPersuasionJordanBelfort } from "@/content/articles/posts/tone-voix-ia-persuasion-jordan-belfort";
import { studioJaduTheSentinelsSerieAnimeeIa } from "@/content/articles/posts/studio-jadu-the-sentinels-serie-animee-ia";
import { canvaDesactiverIaGenerative } from "./posts/canva-desactiver-ia-generative";
import { geminiMacAgentApplicationsCreatifs } from "./posts/gemini-mac-agent-applications-creatifs";
import { etsyIaEntrainementCreationsVendeurs } from "./posts/etsy-ia-entrainement-creations-vendeurs";
import { bindingOfIsaacMusiqueIaSuno } from "./posts/binding-of-isaac-musique-ia-suno";
import { grokImaginePlainteDeepfakesOregonVirginie } from "./posts/grok-imagine-plainte-deepfakes-oregon-virginie";
import { geminiHistoriqueSansEntrainementIa } from "./posts/gemini-historique-sans-entrainement-ia";
import { chatgptChatWorkLimitesPartagees } from "./posts/chatgpt-chat-work-limites-partagees";
import { madeByHumansLabelFaitParHumains } from "./posts/made-by-humans-label-fait-par-humains";
import { cocaColaPubNoelSansIa } from "./posts/coca-cola-pub-noel-sans-ia";
import { kandinskySr2UpscalerGratuit } from "./posts/kandinsky-sr-2-upscaler-gratuit";
import { sensenovaU16AffichesIaTexte } from "./posts/sensenova-u1-6-affiches-ia-texte";
import { stockFootageIaVendre } from "@/content/articles/posts/stock-footage-ia-vendre";
import { finalDraftAvis } from "@/content/articles/posts/final-draft-avis";
import { miniatureYoutubeStrategieCtr } from "@/content/articles/posts/miniature-youtube-strategie-ctr";
import { ideesScenarioCourtMetrage } from "@/content/articles/posts/idees-scenario-court-metrage";
import { calendrierContenuIa } from "@/content/articles/posts/calendrier-contenu-ia";
import { chatgptPhotoPrompts } from "@/content/articles/posts/chatgpt-photo-prompts";
import { traduireChaineYoutubeIa } from "@/content/articles/posts/traduire-chaine-youtube-ia";
import { videoGenerativeDefinition } from "@/content/articles/posts/video-generative-definition";
import { veilleIaCreativeMethode } from "@/content/articles/posts/veille-ia-creative-methode";
import { commentIaGenereImage } from "@/content/articles/posts/comment-ia-genere-image";
import { declarerContenuIaPlateformes } from "@/content/articles/posts/declarer-contenu-ia-plateformes";
import { iaRemplaceVideastes } from "@/content/articles/posts/ia-remplace-videastes";
import { erreursVideoIaEviter } from "@/content/articles/posts/erreurs-video-ia-eviter";
import { challenge7JoursVideoIa } from "@/content/articles/posts/challenge-7-jours-video-ia";
import { minimaxH3VideoRapideLicenceEurope } from "./posts/minimax-h3-video-rapide-licence-europe";
import { tencentHy3d36Modeles3dRetouche } from "./posts/tencent-hy3d-3-6-modeles-3d-retouche";
import { sunoRemixChantsNoelDomainePublic } from "./posts/suno-remix-chants-noel-domaine-public";
import { youtubeMusiqueIaPaiementsAbonnements } from "./posts/youtube-musique-ia-paiements-abonnements";
import { omnicomDefiMicroSeriesIaLeonardoTiktok } from "./posts/omnicom-defi-micro-series-ia-leonardo-tiktok";
import { higgsfieldValorisation15MilliardsVideoIa } from "./posts/higgsfield-valorisation-15-milliards-video-ia";
import { kapwingMcpMontageVideoClaudeChatgpt } from "./posts/kapwing-mcp-montage-video-claude-chatgpt";
import { ideogram46DevPoidsOuvertsLicence } from "./posts/ideogram-4-6-dev-poids-ouverts-licence";
import { gettyStabilityAiAppelUkImagesIa } from "./posts/getty-stability-ai-appel-uk-images-ia";
import { midjourneyV9NouveautesWorkflow } from "./posts/midjourney-v9-nouveautes-workflow";
import { aceMusicV1FlashMusiqueIaLocale } from "./posts/ace-music-v1-flash-musique-ia-locale";
import { elevenDubbingV25DoublageIaChansons } from "./posts/eleven-dubbing-v2-5-doublage-ia-chansons";
import { cameraControlVideoIa } from "@/content/articles/posts/camera-control-video-ia";
import { restaurerVideoAncienneIa } from "@/content/articles/posts/restaurer-video-ancienne-ia";
import { videoIaSonNatif } from "@/content/articles/posts/video-ia-son-natif";
import { photosCorporateEquipeIa } from "@/content/articles/posts/photos-corporate-equipe-ia";
import { mannequinVirtuelIaMode } from "@/content/articles/posts/mannequin-virtuel-ia-mode";
import { videoIaTourisme } from "@/content/articles/posts/video-ia-tourisme";
import { videoIaStyleAnime } from "@/content/articles/posts/video-ia-style-anime";
import { documentaireIaReconstitution } from "@/content/articles/posts/documentaire-ia-reconstitution";
import { avatarsIaFormationEntreprise } from "@/content/articles/posts/avatars-ia-formation-entreprise";
import { serieVideosCoherentesBatch } from "@/content/articles/posts/serie-videos-coherentes-batch";
import { comfyuiVideoWorkflow } from "@/content/articles/posts/comfyui-video-workflow";
import { loraProduitEcommerce } from "@/content/articles/posts/lora-produit-ecommerce";
import { contratVideoIaClient } from "@/content/articles/posts/contrat-video-ia-client";
import { temoignageClientVideoIa } from "@/content/articles/posts/temoignage-client-video-ia";
import { videoRecrutementIa } from "@/content/articles/posts/video-recrutement-ia";
import { adapterSceneClassiqueCourtMetrageIa } from "@/content/articles/posts/adapter-scene-classique-court-metrage-ia";
import { recyclerContenuIaFormats } from "@/content/articles/posts/recycler-contenu-ia-formats";
import { visuelsMarronniersIa } from "@/content/articles/posts/visuels-marronniers-ia";
import { storytellingMarqueVideoIa } from "@/content/articles/posts/storytelling-marque-video-ia";
import { bibleUniversFilmIaMethode } from "@/content/articles/posts/bible-univers-film-ia-methode";
import { rattraperPlanIaMontageCoupes } from "@/content/articles/posts/rattraper-plan-ia-montage-coupes";
import { clonerVoixIaUsages } from "@/content/articles/posts/cloner-voix-ia-usages";
import { geminiCreateursGuide } from "@/content/articles/posts/gemini-createurs-guide";
import { chatgptAssistantProduction } from "@/content/articles/posts/chatgpt-assistant-production";
import { showreelVideoIa } from "@/content/articles/posts/showreel-video-ia";
import { combienFacturerVideoIa } from "@/content/articles/posts/combien-facturer-video-ia";
import { tendancesVideoIa2027 } from "@/content/articles/posts/tendances-video-ia-2027";
import { nanoBanana2Guide } from "@/content/articles/posts/nano-banana-2-guide";
import { adobeFireflyVideoGuide } from "@/content/articles/posts/adobe-firefly-video-guide";
import { videoIaEducationEnseignants } from "@/content/articles/posts/video-ia-education-enseignants";
import { motionDesignIa } from "@/content/articles/posts/motion-design-ia";
import { videoExplicativeIa } from "@/content/articles/posts/video-explicative-ia";
import { videoIaOpenSource } from "@/content/articles/posts/video-ia-open-source";
import { bRollIa } from "@/content/articles/posts/b-roll-ia";
import { videoLinkedinIa } from "@/content/articles/posts/video-linkedin-ia";

const beginnerArticles = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "content/articles/beginner-articles.json"),
    "utf8",
  ),
) as Article[];

export const articles: Article[] = [
  ...beginnerArticles,
  videoIaGuideComplet,
  imageIaGuideComplet,
  promptIaGuideComplet,
  kling3TurboOmniJuin2026,
  combienCouteIaCreativeMois,
  higgsfieldCreativeOsJuin2026,
  elevenlabsMusicV2StableAudioSuno,
  focaleObjectifPromptIa,
  screenweaverScenarioStoryboardIa,
  ecrireScenarioIaMethodeOutils,
  adobeFireflyAndroidImagenVeo,
  krea2Images2Secondes,
  imageToVideoIaMethode,
  lumaRay32ControleVideoIa,
  lumaSkillsWorkflowReutilisable,
  glossaireIaCreativeTermes,
  midjourneyV81MiseAJour,
  runwaySeedance2FastAleph2,
  comfyuiWorkflowNodalDebutant,
  detecterImageGenereeIa,
  universVisuelMarqueIa,
  automatiserProductionContenuIa,
  batchProduireVisuelsCoherentsSerie,
  fixerPrixCreationIaGrille,
  trouverPremiersClientsCreationIa,
  gagnerArgentIaCreativeModeles,
  devenirFreelanceCreationIa,
  promptMidjourneyParametres,
  banqueStylesVisuelsIa,
  loraEntrainerStyleVisage,
  ponderationPromptPoidsMots,
  controlnetPosesControlerComposition,
  seedCfgStepsReglagesImageIa,
  restaurerColoriserPhotoIa,
  upscaleVideoIa,
  changerStyleImageIa,
  detourerSupprimerFondIa,
  genererModeles3dIa,
  inpaintingIaRetoucherImage,
  pikaLumaAlternativesVideoIa,
  hailuoWanSeedanceVideoIa,
  ideogramTexteLisibleImagesIa,
  recraftDesignVectorielIcones,
  leonardoAiImagesAssets,
  kreaAiTempsReelUpscale,
  sousTitresAutomatiquesIaVideo,
  magnificUpscalersIaAgrandirImage,
  lipSyncIaFaireParlerPersonnage,
  doublageTraductionVideoIa,
  mockupsProduitIa,
  clipMusicalIa,
  avatarsIaUgcPresentateurVirtuel,
  visuelsReseauxSociauxIaMois,
  creerLogoIaMethodeOutils,
  portraitsIaPhotoProfilLinkedin,
  visuelsPublicitairesIaConvertissent,
  photosProduitIaShooting,
  illustrationIaCreerPro,
  imagesAbstraitesIa,
  lumiereCinemaAmbiancesImagesIa,
  illustrationCinemaConceptArtIa,
  renduPelliculeGrainFilmIa,
  imagesCinemaIaSceneFilm,
  videoCourteIaTiktokReelsShorts,
  filmIaGratuitCourtMetrage,
  klingAiVideosCinematiques,
  runwayGuideVideoIa,
  veo3GenererVideosIa,
  soraOpenaiCreerVideos,
  creerVideoIaGratuit,
  meilleursSitesVideoIaGratuits,
  stableDiffusionDebutantDemarrer,
  midjourneyVsFluxVsDalle,
  dalleChatgptCreerImages,
  googleImagenNanoBananaPhotorealisme,
  meilleursGenerateursImagesIa2026,
  midjourneyDebutantPremiereImage,
  genererImageIaGuideDebutant,
  creerImagesIaGratuitOutils,
  bibliothequePromptsReutilisables,
  prolongerPlanIaAuDela5Secondes,
  corrigerMainsYeuxDefautsAnatomiquesIa,
  portfolioCreationsIaQuiConvertit,
  decrireLumierePromptIa,
  structure3ActesVideoIa,
  compositionCadrageImageIa,
  hook3SecondesVideoIa,
  promptStructure4BlocsIa,
  raccordContinuitePlansIa,
  promptNegatifIaImagesPropres,
  budgetRenduTempsCoutIa,
  workflowClientBriefLivraisonIa,
  stabilitePersonnageMultiPlans,
  storyboardShotlistNotionIa,
  elevenlabsVoiceoverPub,
  sunoMusiquePubCourte,
  ideogramTypographieAfficheCinema,
  sdxlEtalonnerPeauLumiere,
  klingRunwayMontageAds,
  fluxLoraPubliciteLocale,
  formationIaVideo,
  promptImageIaCinema,
  videosIaJoliesMaisVides,
  creerStoryboardIa,
  iaImageRealiste,
  creerPubliciteIa,
  meilleursOutilsIaVideo,
  personnageCoherentIa,
  workflowIaCreatif,
  creerFilmIa,
  grokImagineVideo15Juin2026,
  minimaxHubCreationVideoIa,
  monterVideoIaCapcutDavinci,
  seedance25VideoIa30Secondes,
  geminiImagesPersonnaliseesDonneesGoogle,
  pourquoiVideosIaAirFaux,
  promptsVideoIa50Exemples,
  agenceVideoIaLancer,
  veo3VsSoraComparatif,
  chaineYoutubeAutomatiseeIa,
  creerVideoYoutubeIa,
  promptVeo3Exemples,
  creerPlanVideoIaImaginode,
  videoIaPourEntreprise,
  heygenGuideAvatars,
  elevenlabsGuideComplet,
  sunoGuideComplet,
  vendreVideosIa,
  klingVsRunwayComparatif,
  promptsKlingExemples,
  scriptVideoChatgpt,
  influenceurVirtuelIa,
  voixOffIaGuide,
  decouperVideoLongueShortsIa,
  photoCulinaireIaRestaurant,
  videoIaImmobilier,
  midjourneyVideoGuide,
  ugcIaPourMarques,
  capcutIaFonctions,
  musiqueIaDroitsVideos,
  tiktokFormatsVideoIaViraux,
  apprendreIaCreativeParcours,
  vendrePromptsTemplatesIa,
  synthesiaVsHeygen,
  festivalsFilmsIa,
  decorsCinemaIa,
  acteursIaCastingVirtuel,
  vfxIaEffetsSpeciaux,
  animatiqueIaMethode,
  mascotteMarqueIa,
  videoProduitEcommerceIa,
  videosFormationEnLigneIa,
  bandeAnnonceIa,
  courtMetrageIaNiveauFestival,
  fluxGuideComplet,
  iaCommunityManager,
  videoPubliciteLocaleIa,
  afficheFilmIa,
  grokImagineGuide,
  higgsfieldGuide,
  higgsfieldVsKrea,
  higgsfieldVsLuma,
  higgsfieldVsPika,
  higgsfieldVsHailuoMinimax,
  dzineVsKreaImageIa,
  elevenlabsVsSunoAudioIa,
  nanoBanana3GuideComplet,
  higgsfieldVsRunway,
  higgsfieldVsOpenart,
  higgsfieldVsFlora,
  creerCourtMetrageIa2027,
  udioVsSuno,
  bruitagesSoundDesignIa,
  montageAutomatiqueIa,
  promptsSunoStyles,
  promptsPhotoProduit,
  monetisationYoutubeContenuIa,
  carrouselInstagramIa,
  videoIaSansFiligrane,
  videoIaLongueDuree,
  animerPhotoIa,
  seedanceGuide,
  freepikMagnificSpacesAvis,
  meilleursOutilsStoryboardIa,
  alternativesStoryboarder,
  storyboardIaGratuitTutoriel,
  alternativesSora,
  scriptToVideoIaTutoriel,
  meilleuresPlateformesIaToutEnUn,
  alternativesBoords,
  openartAvis,
  seedanceVsVeo,
  kreaAiAvis,
  dreaminaVsCapcut,
  midjourneyAvis2026,
  pikaAvis,
  alternativesGratuitesMidjourney,
  midjourneyVsNanoBanana,
  leonardoAiAvis2026,
  robotsTxtEntrainementIaCreateurs,
  chatgptImages26Gif,
  openartVsLeonardo,
  pikaVsPixverse,
  alternativesHeygenGratuit,

  deepfakeCreateurDroit,
  pikaH3FlexDisponiblePikaArt,
  instagramEditsMacMcpAgentsIa,
  physicl10MillionsMonde3dRobots,
  metaMuseVoixAvatarsTempsReel,
  olmPokemonIaColorisationTroisImages,
  adobeCreateursIaResultatPresque,
  openaiUpworkFreelancesIaVideo,
  elevenlabsScribeV3SousTitresVideo,
  nectarCreatorAgentMarquesCreateurs,
  photoshopRelightEclairageIaPhoto,
  higgsfieldGpuLouerCarteGraphiqueIa,
  fireflyModelesPartenairesUsageCommercial,
  photaLabsPhotosIaRessemblance,
  toneVoixIaPersuasionJordanBelfort,
  studioJaduTheSentinelsSerieAnimeeIa,
  canvaDesactiverIaGenerative,
  geminiMacAgentApplicationsCreatifs,
  etsyIaEntrainementCreationsVendeurs,
  bindingOfIsaacMusiqueIaSuno,
  grokImaginePlainteDeepfakesOregonVirginie,
  geminiHistoriqueSansEntrainementIa,
  chatgptChatWorkLimitesPartagees,
  madeByHumansLabelFaitParHumains,
  cocaColaPubNoelSansIa,
  kandinskySr2UpscalerGratuit,
  sensenovaU16AffichesIaTexte,
  apprendreEcrireScenario,
  stockFootageIaVendre,
  finalDraftAvis,
  miniatureYoutubeStrategieCtr,
  ideesScenarioCourtMetrage,
  calendrierContenuIa,
  chatgptPhotoPrompts,
  traduireChaineYoutubeIa,
  videoGenerativeDefinition,
  veilleIaCreativeMethode,
  commentIaGenereImage,
  declarerContenuIaPlateformes,
  iaRemplaceVideastes,
  erreursVideoIaEviter,
  challenge7JoursVideoIa,
  minimaxH3VideoRapideLicenceEurope,
  tencentHy3d36Modeles3dRetouche,
  sunoRemixChantsNoelDomainePublic,
  youtubeMusiqueIaPaiementsAbonnements,
  omnicomDefiMicroSeriesIaLeonardoTiktok,
  higgsfieldValorisation15MilliardsVideoIa,
  kapwingMcpMontageVideoClaudeChatgpt,
  ideogram46DevPoidsOuvertsLicence,
  gettyStabilityAiAppelUkImagesIa,
  midjourneyV9NouveautesWorkflow,
  aceMusicV1FlashMusiqueIaLocale,
  elevenDubbingV25DoublageIaChansons,
  cameraControlVideoIa,
  restaurerVideoAncienneIa,
  videoIaSonNatif,
  photosCorporateEquipeIa,
  mannequinVirtuelIaMode,
  videoIaTourisme,
  videoIaStyleAnime,
  documentaireIaReconstitution,
  avatarsIaFormationEntreprise,
  serieVideosCoherentesBatch,
  comfyuiVideoWorkflow,
  loraProduitEcommerce,
  contratVideoIaClient,
  temoignageClientVideoIa,
  videoRecrutementIa,
  adapterSceneClassiqueCourtMetrageIa,
  recyclerContenuIaFormats,
  visuelsMarronniersIa,
  storytellingMarqueVideoIa,
  bibleUniversFilmIaMethode,
  rattraperPlanIaMontageCoupes,
  clonerVoixIaUsages,
  geminiCreateursGuide,
  chatgptAssistantProduction,
  showreelVideoIa,
  combienFacturerVideoIa,
  tendancesVideoIa2027,
  nanoBanana2Guide,
  adobeFireflyVideoGuide,
  videoIaEducationEnseignants,
  motionDesignIa,
  videoExplicativeIa,
  videoIaOpenSource,
  bRollIa,
  videoLinkedinIa,
];
