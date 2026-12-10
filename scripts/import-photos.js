// One-off: copies the client's photos from the old site download into public/images with readable names,
// resized to at most 1600px wide. Usage: node scripts/import-photos.js <folder with old site's images/>
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");
const src = process.argv[2];
const out = path.join(__dirname, "..", "public", "images");
const G = (f) => path.join(src, "gallery", f);
const map = {
  "site/table-mountain-sunset-bloubergstrand": G("Other/027other.webp"),
  "site/frank-dube-game-drive": path.join(src, "tours/wildlife_tour2.webp"),
  "site/german-vehicle": G("Other/032other.webp"),
  "site/logo-icon": path.join(src, "logo/logo_icon_yellow_bright.webp"),
  "site/va-waterfront-table-mountain": G("Other/001other.webp"),
  "site/sunrise-lions-head": G("Other/013other.webp"),

  "tours/cape-peninsula-cape-of-good-hope": G("CapePeninsulaTour/000cape_peninsula.webp"),
  "tours/cape-peninsula-cape-point-baboon": G("CapePeninsulaTour/001cape_peninsula.webp"),
  "tours/cape-peninsula-boulders-penguins": G("CapePeninsulaTour/002cape_peninsula.webp"),
  "tours/cape-peninsula-camps-bay": G("CapePeninsulaTour/003cape_peninsula.webp"),
  "tours/cape-peninsula-cape-of-good-hope-waves": G("Other/020other.webp"),
  "tours/cape-peninsula-two-penguins": G("Other/021other.webp"),
  "tours/cape-peninsula-penguins-beach": G("Other/026other.webp"),
  "tours/cape-peninsula-baboon-fynbos": G("Other/022other.webp"),

  "tours/safari-lion": G("2DayBestSafari/lionbestsafari.webp"),
  "tours/safari-lodge-sunset": G("2DayBestSafari/000bestsafari.webp"),
  "tours/safari-stony-point-penguins": G("2DayBestSafari/001bestsafari.webp"),
  "tours/safari-zebra": G("2DayBestSafari/002bestsafari.webp"),
  "tours/safari-elephants": G("2DayBestSafari/003bestsafari.webp"),
  "tours/safari-lionesses": G("2DayBestSafari/004bestsafari.webp"),
  "tours/safari-giraffe": G("2DayBestSafari/005bestsafari.webp"),
  "tours/safari-game-drive": G("2DayBestSafari/009bestsafari.webp"),
  "tours/safari-rhino": G("2DayBestSafari/010bestsafari.webp"),
  "tours/safari-lodge-room": G("2DayBestSafari/008bestsafari.webp"),
  "tours/safari-lodge-deck": G("2DayBestSafari/012bestsafari.webp"),

  "tours/city-table-mountain-cable-car": G("MotherCityTour/000mother_city.webp"),
  "tours/city-city-hall": G("MotherCityTour/001mother_city.webp"),
  "tours/city-castle-of-good-hope": G("MotherCityTour/002mother_city.webp"),
  "tours/city-table-mountain": G("MotherCityTour/003mother_city.webp"),
  "tours/city-bo-kaap": G("Other/005other.webp"),
  "tours/city-bo-kaap-houses": G("Other/006other.webp"),
  "tours/city-table-mountain-frame": G("Other/003other.webp"),

  "tours/winelands-cheetah-statue": G("BothCapePeninsulaAndWinelands/000both.webp"),
  "tours/winelands-vineyards-mountains": G("BothCapePeninsulaAndWinelands/001both.webp"),
  "tours/peninsula-cape-point-lighthouse-path": G("BothCapePeninsulaAndWinelands/003both.webp"),
  "tours/peninsula-ostrich": G("BothCapePeninsulaAndWinelands/004both.webp"),
  "tours/winelands-valley": G("Other/007other.webp"),
  "tours/winelands-vineyards": G("Other/008other.webp"),

  "tours/agulhas-lighthouse": G("CapeAgulhas/000cape_agulhas.webp"),
  "tours/agulhas-two-oceans-plaque": G("CapeAgulhas/001cape_agulhas.webp"),
  "tours/agulhas-lighthouse-boardwalk": G("CapeAgulhas/002cape_agulhas.webp"),
  "tours/agulhas-africa-map": G("CapeAgulhas/003cape_agulhas.webp"),
  "tours/agulhas-shipwreck": G("CapeAgulhas/004cape_agulhas.webp"),
  "tours/agulhas-lighthouse-storm": G("CapeAgulhas/005cape_agulhas.webp"),
  "tours/agulhas-southern-tip": G("Other/009other.webp"),

  "tours/west-coast-table-mountain-blouberg": G("BestOfWestCoast/000best_of_west_coast.webp"),
  "tours/west-coast-bloubergstrand-beach": G("BestOfWestCoast/001best_of_west_coast.webp"),
  "tours/west-coast-khwa-ttu-fire": G("BestOfWestCoast/002best_of_west_coast.webp"),
  "tours/west-coast-khwa-ttu-shelter": G("BestOfWestCoast/003best_of_west_coast.webp"),
  "tours/west-coast-quad-biking": G("BestOfWestCoast/005best_of_west_coast.webp"),

  "tours/hermanus-whale-breach": G("Hermanus/002hermanus.webp"),
  "tours/hermanus-whale-watchers": G("Hermanus/003hermanus.webp"),
  "tours/hermanus-cliff-statue": G("Hermanus/000hermanus.webp"),
  "tours/hermanus-whale-surface": G("Other/016other.webp"),
  "tours/hermanus-whale-blow": G("Other/017other.webp"),

  "tours/wine-estate-terrace": G("WineTour/003wine_tour.webp"),
  "tours/wine-cape-dutch-manor": G("WineTour/004wine_tour.webp"),
  "tours/wine-vineyards": G("WineTour/000wine_tour.webp"),
  "tours/wine-garden-terrace": G("WineTour/002wine_tour.webp"),
  "tours/wine-klein-goederust": G("Other/033other.webp"),

  "tours/aquila-lion": G("AquilaGameReserve/000aquila.webp"),
  "tours/aquila-rhino-zebra": G("AquilaGameReserve/001aquila.webp"),
  "tours/aquila-chalets": G("AquilaGameReserve/002aquila.webp"),
  "tours/aquila-game-vehicle": G("AquilaGameReserve/004aquila.webp"),
  "tours/aquila-lion-cub": G("AquilaGameReserve/006aquila.webp"),
  "tours/aquila-lioness": G("AquilaGameReserve/007aquila.webp"),
  "tours/aquila-zebras": G("AquilaGameReserve/008aquila.webp"),

  "tours/birding-flamingos": G("BirdLoversWestCoast/004bird_lovers.webp"),
  "tours/birding-photographer": G("BirdLoversWestCoast/001bird_lovers.webp"),
  "tours/birding-osprey": G("BirdLoversWestCoast/002bird_lovers.webp"),
  "tours/birding-wader": G("BirdLoversWestCoast/003bird_lovers.webp"),

  "tours/langa-mural": G("KwaLangaTownshipTours/003kwalanga.webp"),
  "tours/langa-high-school": G("KwaLangaTownshipTours/000kwalanga.webp"),
  "tours/langa-drummer": G("KwaLangaTownshipTours/001kwalanga.webp"),
  "tours/langa-local-guide": G("KwaLangaTownshipTours/004kwalanga.webp"),
  "tours/langa-guga-sthebe-art": G("KwaLangaTownshipTours/005kwalanga.webp"),
  "tours/langa-guga-sthebe": G("KwaLangaTownshipTours/007kwalanga.webp"),
  "tours/langa-guest-house": G("KwaLangaTownshipTours/010kwalanga.webp"),
};
(async () => {
  for (const [name, file] of Object.entries(map)) {
    const dest = path.join(out, name + ".webp");
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    await sharp(file).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest);
  }
  console.log(Object.keys(map).length, "photos written");
})();
