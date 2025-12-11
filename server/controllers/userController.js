// ✅ GET /api/user/
export const getUserData = async (req, res) => {
  try {
    const role = req.user.role;
    const recentSearchCities = req.user.recentSearchCities;
    res.json({ success: true, role, recentSearchCities });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};



// ✅ POST /api/user/recent-search
export const storeRecentSearchedCities = async (req, res) => {
  try {
    const { recentSearchedCity } = req.body;
    const user = req.user; // ✅ No need for `await`

    if (!recentSearchedCity) {
      return res.json({ success: false, message: "City is required" });
    }

    // Optional: remove duplicates before adding
    user.recentSearchCities = user.recentSearchCities.filter(
      (city) => city.toLowerCase() !== recentSearchedCity.toLowerCase()
    );

    // Maintain max 3 items
    if (user.recentSearchCities.length >= 3) {
      user.recentSearchCities.shift();
    }

    user.recentSearchCities.push(recentSearchedCity);
    await user.save();

    res.json({ success: true, message: "City added", recentSearchCities: user.recentSearchCities });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
