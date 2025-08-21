class Storage {
  static getCalorieLimit(defaultLimit = 2000) {
    let calorieLimit;
    if (localStorage.getItem("calorieLimit") === null) {
      calorieLimit = defaultLimit;
    } else {
      calorieLimit = +localStorage.getItem("calorieLimit");
    }
    return calorieLimit;
  }
  static getTotalCalories(defaultLimit = 0) {
    let totalCalorie;
    if (localStorage.getItem("totalCalorie") === null) {
      totalCalorie = defaultLimit;
    } else {
      totalCalorie = +localStorage.getItem("totalCalorie");
    }
    return totalCalorie;
  }
  static getConsumedCalories(defaultLimit = 0) {
    let consumedCalorie;
    if (localStorage.getItem("consumedCalorie") === null) {
      consumedCalorie = defaultLimit;
    } else {
      consumedCalorie = +localStorage.getItem("consumedCalorie");
    }
    return consumedCalorie;
  }
  static getBurnedCalories(defaultLimit = 0) {
    let burnedCalorie;
    if (localStorage.getItem("burnedCalorie") === null) {
      burnedCalorie = defaultLimit;
    } else {
      burnedCalorie = +localStorage.getItem("burnedCalorie");
    }
    return burnedCalorie;
  }
  static getMeals() {
    let meals;
    if (localStorage.getItem("meals") === null) {
      meals = [];
    } else {
      meals = JSON.parse(localStorage.getItem("meals"));
    }
    return meals;
  }
  static getWorkout() {
    let workouts;
    if (localStorage.getItem("workouts") === null) {
      workouts = [];
    } else {
      workouts = JSON.parse(localStorage.getItem("workouts"));
    }
    return workouts;
  }
  static setCalorieLimit(limit) {
    localStorage.setItem("calorieLimit", limit);
  }
  static setTotalCalorie(limit) {
    localStorage.setItem("totalCalorie", limit);
  }
  static setConsumedCalorie(limit) {
    localStorage.setItem("consumedCalorie", limit);
  }
  static setBurnedCalorie(limit) {
    localStorage.setItem("burnedCalorie", limit);
  }
  static setMeals(mealArr) {
    localStorage.setItem("meals", JSON.stringify(mealArr));
  }
  static setWorkouts(workoutArr) {
    localStorage.setItem("workouts", JSON.stringify(workoutArr));
  }
  static clearStorage() {
    localStorage.clear();
  }
}

export default Storage;
