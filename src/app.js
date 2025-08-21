import "./css/styles.css";
import "./css/bootstrap.css";
import "@fortawesome/fontawesome-free/js/all.js";
import "bootstrap";
import CalorieTracker from "./tracker";
import Meal from "./meals";
import Workout from "./workouts";
import Storage from "./storage";

class App {
  constructor() {
    this._tracker = new CalorieTracker();

    document
      .querySelector("#meal-form")
      .addEventListener("submit", this._newMeal.bind(this));

    document
      .querySelector("#workout-form")
      .addEventListener("submit", this._newWorkout.bind(this));

    document
      .querySelector("#limit-form")
      .addEventListener("submit", this._newDailyLimit.bind(this));

    document
      .querySelector("#filter-meals")
      .addEventListener("input", this._filterMeals.bind(this));

    document
      .querySelector("#filter-workouts")
      .addEventListener("input", this._filterWorkout.bind(this));

    document
      .querySelector("#reset")
      .addEventListener("click", this._resetDay.bind(this));
  }

  _newMeal(e) {
    e.preventDefault();

    const name = document.querySelector("#meal-name");
    const calories = document.querySelector("#meal-calories");

    //validate the inputs
    if (name.value === "" || calories.value === "") {
      alert("Enter a valid name and calories");
    } else {
      const meal = new Meal(name.value, +calories.value);
      this._tracker.addMeal(meal);
      name.value = "";
      calories.value = "";
    }
  }

  _newWorkout(e) {
    e.preventDefault();

    const name = document.querySelector("#workout-name");
    const calories = document.querySelector("#workout-calories");

    if (name.value === "" || calories.value === "") {
      alert("Please enter a valid workout and calorie value");
    } else {
      const workout = new Workout(name.value, +calories.value);
      this._tracker.addWorkOut(workout);
      name.value = "";
      calories.value = "";
    }
  }

  _newDailyLimit(e) {
    e.preventDefault();

    const limit = document.querySelector("#limit");

    if (limit.value === "" || isNaN(limit.value)) {
      alert("Please enter a valid number");
    }

    this._tracker._setCalories = +limit.value;
    Storage.setCalorieLimit(limit.value);
    this._tracker._remainingCalories = +limit.value;

    this._tracker._renderStats();
    limit.value = "";
  }

  _filterMeals(e) {
    const typed = e.target.value.toLowerCase();
    let filteredArray = this._tracker._meals.filter((meal) => {
      return meal.name.toLowerCase().includes(typed);
    });
    this._tracker._displayMeals(filteredArray);
  }

  _filterWorkout(e) {
    const typed = e.target.value.toLowerCase();
    let filteredArray = this._tracker._workouts.filter((workout) => {
      return workout.name.toLowerCase().includes(typed);
    });
    this._tracker._displayWorkout(filteredArray);
  }

  _resetDay(e) {
    this._tracker._setCalories = 2000;
    this._tracker._totalCalories = 0;
    this._tracker._consumedCalories = 0;
    this._tracker._burnedCalories = 0;
    this._tracker._meals = [];
    this._tracker._workouts = [];
    Storage.clearStorage();
    this._tracker._renderStats();
  }
}

const app = new App();
