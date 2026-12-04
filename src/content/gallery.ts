/**
 * Portfolio images.
 *
 * Photos are currently served from the existing Squarespace CDN.
 * IMPORTANT: download the originals before cancelling Squarespace — these URLs stop
 * working when the Squarespace site is closed. Then upload them to a CDN (or
 * /public) and update `CDN` + `src/lib/image-loader.ts`.
 */
const CDN = "https://images.squarespace-cdn.com/content/v1/60fc5b8cbfbe1c4483f806ae/";

export interface Photo {
  src: string;
  alt: string;
  /** Short print-label caption shown under the photo. */
  caption: string;
  width: number;
  height: number;
  category: string;
}

function photo(path: string, alt: string, caption: string, category: string, width = 1500, height = 844): Photo {
  return { src: CDN + path, alt, caption, width, height, category };
}

/* ---------------------------------------------------------------- real estate */

export const realEstateCategories = ["Interiors", "Exteriors", "Twilight", "Aerial"] as const;

export const realEstatePhotos: Photo[] = [
  photo("437639b2-4fb2-4ce5-a04a-2132fffca346/Pool+Twilight.jpg", "Single-story home and pool lit up under a pink and orange twilight sky", "Pool twilight", "Twilight", 1500, 844),
  photo("6eb23a9d-d8ef-4e0a-9b8b-591260d3fcdc/8035+Waterbend+Trail+SUNRISE-3-2.jpg", "Open-plan great room with a lake view at sunrise and warm cove lighting", "Great room at sunrise, Waterbend Trail", "Interiors"),
  photo("082700a4-780a-4a66-952a-191ff6467b06/Virtual+Twilight+Anna+Maria+Large.jpg", "Three-story coastal home on Anna Maria Island glowing at dusk with palm trees", "Virtual twilight, Anna Maria Island", "Twilight", 1500, 1037),
  photo("2fff5142-26a1-4aee-ae4c-7695a4c03b21/Real+Estate+Sample-1.jpg", "Modern white two-story home with dark garage doors and palms under a blue sky", "Front elevation", "Exteriors"),
  photo("3835f244-b0dd-473f-bbd3-93ea729a316b/21237+Holmes+Cir-8.jpg", "Covered lanai with fire table and lounge seating opening into the living room", "Lanai and living room, Holmes Circle", "Interiors"),
  photo("eec2fb2a-05f9-4ac9-9e5c-7ee7e406ea05/Real+Estate+Sample-3.jpg", "Top-down drone view of a pool and canal-front backyard", "Pool from above", "Aerial"),
  photo("d7b97038-f9fd-4ec6-9a2d-03881a190289/Real+Estate+Sample_B.jpg", "Contemporary home with glass walls and an infinity-edge pool", "Contemporary pool home", "Exteriors", 1500, 1273),
  photo("0afee542-71dd-4a4b-81b4-eb65058a989e/Corfu+Pl.jpg", "Bright white kitchen and living room with water views", "Kitchen and living, Corfu Place", "Interiors"),
  photo("c0509841-d0ca-496d-868f-6d9f39e0ea82/Real+Estate+Sample-9.jpg", "Two-story home with warm exterior lights at dusk", "Dusk exterior", "Twilight"),
  photo("84670684-959f-428e-af54-885ae5721e82/Real+Estate+Sample-7.jpg", "Drone view over a Sarasota marina and bay", "Marina from the air", "Aerial"),
  photo("ced91fe1-1033-46d0-8bdc-17edcd70b788/Longboat+Key+New+Build", "New-build living room with a large kitchen island on Longboat Key", "New build, Longboat Key", "Interiors"),
  photo("09a5e429-f1f8-46a6-9b13-15fe30d89233/Real+Estate+Sample-5.jpg", "Infinity pool and terrace at sunset", "Pool terrace at sunset", "Exteriors"),
  photo("31130b95-c9fd-43de-a3b1-3aafd03916d0/Real+Estate+Sample-14.jpg", "Screened pool enclosure lit at night with landscape lighting", "Lanai at night", "Twilight"),
  photo("76300ece-11ae-4ca7-81d4-1831ae3b9680/Longboat_Key_New_Build", "Drone view of a canal-front new build with dock and boat lift on Longboat Key", "Canal dock and boat lift, Longboat Key", "Aerial"),
  photo("bc072231-4b39-41b2-b9ec-283975388939/804+Crosswind+Ave-27%282%29.jpg", "Living room with sliding glass walls open to the pool", "Living room, Crosswind Avenue", "Interiors", 1500, 1108),
  photo("0d0c3518-73e2-435a-bd35-594fe3059e52/Real+Estate+Sample-11.jpg", "Pool deck with lounge chairs and palm trees", "Pool deck", "Exteriors"),
  photo("089fa4c4-676b-45f2-a882-1f136f1d7fc1/11+Sandy+Cove+Rd-33.jpg", "Drone view of a boat crossing clear turquoise water", "Boating off the coast", "Aerial", 1500, 718),
  photo("1da1de42-5ecc-4393-b7c6-907589ea2499/Real+Estate+Sample-13.jpg", "Aerial view of a white-sand beach and turquoise Gulf water", "Gulf beach from the air", "Aerial"),
  photo("6041cc5e-c74c-4dca-8fdf-00700583158c/Real+Estate+Sample-2.jpg", "Great room with vaulted ceiling, kitchen and colorful accent chairs", "Great room", "Interiors"),
  photo("7ce48c84-2367-41a3-833f-0feac35c0cf7/1212+Benjamin+Franklin+Dr+%23909-63.jpg", "Drone view of Lido Key and the Gulf coastline at dusk", "Lido Key at dusk", "Aerial"),
  photo("c5982d12-71e5-48a9-9cfe-26cea7e5eb11/Longboat+Key+ome+on+the+Water", "Kitchen and living area with a long island and water views on Longboat Key", "Home on the water, Longboat Key", "Interiors"),
  photo("638e3ece-2531-4e29-8c27-2b7b16d5cd4b/Real+Estate+Sample-6.jpg", "Bright open living and dining space with white furniture", "Open living and dining", "Interiors"),
  photo("e990671f-044a-440d-9551-3a3563145b86/Bird+Key+Dr%2C+Florida.jpg", "Modern living room with neutral tones and indoor plants on Bird Key", "Living room, Bird Key", "Interiors"),
  photo("e4019b7b-8519-4264-8bb7-1d643f3135c0/Real+Estate+Sample-4.jpg", "Living room with beamed ceiling and white sofas", "Beamed living room", "Interiors"),
  photo("0c025c98-2d56-4514-b68b-810fce8de6b6/Real+Estate+Sample-10.jpg", "White living room with ceiling fan and French doors", "Family room", "Interiors"),
  photo("5ead153b-223b-478e-b764-d771a72f9797/Real+Estate+Sample-12.jpg", "Living room with TV wall and soft blue accents", "Media living room", "Interiors"),
  photo("789bb630-85a6-4a38-8f8d-4cf6baa8343f/Interior-Real-Estate.jpg", "Kitchen with large island and pendant lights opening to the living area", "Kitchen", "Interiors"),
];

/** Example of the free sky and TV-screen replacement (before on the left). */
export const skyReplacementExample = photo(
  "667b61bc-c59b-44b7-8722-1cd71fe0b4ca/test.jpg",
  "Split image of the same house: grey overcast sky on the left, blue sky with clouds on the right",
  "Sky replacement, included free",
  "Exteriors",
  1000,
  1000,
);

/**
 * Before/after pairs for the comparison slider. Add pairs here and the slider
 * section appears automatically on the real estate page.
 * TODO(victor): export matching before/after files (sky, virtual staging, virtual twilight).
 */
export const comparisons: Array<{ label: string; before: Photo; after: Photo }> = [];

/* ---------------------------------------------------------------- portraits */

export const portraitCategories = ["Families", "Weddings", "Portraits", "Island life"] as const;

export const portraitPhotos: Photo[] = [
  photo("c0e9a011-c8a4-41b6-94e7-57a728945fa3/Beach_Portrait_Group_sunset_AMI.jpg", "Family group portrait on the beach at sunset, Anna Maria Island", "Family at sunset, Anna Maria Island", "Families", 3000, 2000),
  photo("19db68e5-4bde-4fe3-a874-2d6462c0b746/Beach_Portrait_Baby_Family.jpg", "Parents holding their baby on the beach", "Beach family portrait", "Families", 2400, 3000),
  photo("cdd39115-bb4b-4a43-b687-8baa58ad376a/Wedding_Beach_AMI_Water_Mike_Nancy.jpg", "Bride and groom standing in the Gulf water on Anna Maria Island", "Beach wedding, Anna Maria Island", "Weddings", 3000, 2000),
  photo("77af3426-53e4-423a-8d1d-2bac79b215ca/Beach_Portrait_Anna_Maria_Grandma_Kiss.jpg", "Grandmother kissing her grandchild on the beach", "Three generations", "Families", 2000, 3000),
  photo("65bce904-ad99-4810-ba49-e5c82982c1e8/AMI_Engagment_Poritrait_holmes+beach.jpg", "Engaged couple embracing on Holmes Beach", "Engagement, Holmes Beach", "Weddings", 3000, 2143),
  photo("679357cf-8f5a-4ba9-9c51-b728b7062029/Leah_Portrait_Beer_Can_Island_log.jpg", "Portrait on a driftwood log at Beer Can Island", "Portrait, Beer Can Island", "Portraits", 3000, 2677),
  photo("c4791b6f-aacc-4499-8bbb-3f43c13738d8/Beach_Portrait_Kids_Shoulders.jpg", "Children riding on their parents' shoulders on the beach", "Shoulder rides", "Families", 2143, 3000),
  photo("3a0fdf20-ee61-4c82-98b3-9024f3f3627e/Wedding_Embrace+Strattons_Dance_Bride_Groom.jpg", "Bride and groom embracing during their first dance", "First dance", "Weddings", 2400, 3000),
  photo("641d9510-b40c-4922-a047-8d35a55f669c/Beach_Portraits.jpg", "Beach portrait in soft evening light", "Evening beach portrait", "Portraits", 2400, 3000),
  photo("e1b1b472-fa15-4871-8fc9-9fe6bec175ab/Anna_Maria_Island_AMI_Aerial_Sunset_Panorama.jpg", "Aerial panorama of Anna Maria Island at sunset", "Anna Maria Island from above", "Island life", 3000, 825),
  photo("36a6fa2c-d2b4-4d27-8479-5e87147e4e0e/Wedding_Portrait_Beauty_Glam_weddingdress_bride.jpg", "Bridal portrait in a wedding dress", "Bridal portrait", "Weddings", 3000, 2000),
  photo("47c95a3c-2b99-4cc4-b931-15e7df6c7ac2/Beach_denim_.jpg", "Beach portrait in denim", "Denim on the sand", "Families", 1999, 3000),
  photo("a97a397e-d731-4253-a5ec-49036729bd5b/Tana1.jpg", "Studio portrait against a plain backdrop", "Studio portrait", "Portraits", 2318, 3000),
  photo("ccf7cd80-6459-4800-bdf6-459c479a1744/Fisherman_AMI_Salt_Life_Anna_Maria.jpg", "Fisherman casting from the shore on Anna Maria Island", "Fisherman, Anna Maria", "Island life", 3000, 2000),
  photo("a4b9327f-2829-4777-8331-9b2c95a58f55/wedding_beach_kiss.jpg", "Newlyweds kissing on the beach", "Beach kiss", "Weddings", 2318, 3000),
  photo("6477a423-3999-4e6d-8a5b-b0c02b48a309/Devs_Bevs_Portrait_Photography_Anna_Maria_Island-Edit.jpg", "Outdoor portrait on Anna Maria Island", "Portrait, Anna Maria Island", "Portraits", 2021, 3000),
  photo("652c11bb-ac09-4e32-b96f-a2c02831d668/Heron_Great_Blue_Anna_Maria_Island.jpg", "Great blue heron on Anna Maria Island", "Great blue heron", "Island life", 2000, 3000),
  photo("802600c3-b0bc-458f-b973-a97806d699f8/Wedding_Cheers_White_Bride_Groom.jpg", "Bride and groom raising a toast", "The toast", "Weddings", 2439, 3000),
  photo("d135f6c4-78a2-40e0-9192-9585c1d878f1/Lifestyle+Group.jpg", "Lifestyle group portrait outdoors", "Lifestyle group", "Portraits", 2318, 3000),
  photo("65ef0735-9519-4a24-83b3-a23878f3d87f/Cortez_Fishing_Village_AMI.jpg", "Boats and docks in Cortez fishing village", "Cortez fishing village", "Island life", 3000, 2000),
  photo("ba104608-b277-43bb-b29c-74a420dbc554/Alex+Portrait+Real+Estate.jpg", "Professional headshot portrait", "Professional portrait", "Portraits", 2318, 3000),
  photo("b3615a62-590d-41e0-9407-196057346266/Anna+Maria+Island+Sailboat+Landscape.jpg", "Sailboat on calm water off Anna Maria Island", "Sailboat off Anna Maria", "Island life", 3000, 2000),
];

/* ---------------------------------------------------------------- page imagery */

export const imagery = {
  homeHero: realEstatePhotos[2], // Virtual twilight, Anna Maria Island
  realEstateHero: realEstatePhotos[0], // Pool twilight
  portraitsHero: portraitPhotos[0], // Family at sunset
  agentsPanel: realEstatePhotos[1],
  familiesPanel: portraitPhotos[6],
  aboutPanorama: photo(
    "c554019c-5a5e-464d-8c3e-c7d2eabaec75/AnnaMariaAerial_LowRes.jpg",
    "Aerial panorama of Anna Maria Island between Tampa Bay and the Gulf of Mexico",
    "Anna Maria Island",
    "Island life",
    3000,
    825,
  ),
  contactHero: portraitPhotos[21], // Sailboat
};
