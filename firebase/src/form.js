// file importaions
import { getData, addData, deleteData,onsnapshot,updateRecipe, signUp,logOut,signIn,authState} from "./firebase";      

// viable declartion
export const recipes =  await getData();   // wait for data to be fetched before proceeding
export const addRecipe =  addData;   // wait for data to be added before proceeding
export const deleteRecipe = deleteData;   // wait for data to be deleted before proceeding
export const snapshot = onsnapshot;   // wait for data to be deleted before proceeding
export const updateRecipes = updateRecipe;   // wait for data to be updated before proceeding
export const signUpUser = signUp;   // wait for data to be updated before proceeding
export const logOutUser = logOut;   // wait for data to be updated before proceeding
export const signInUser = signIn;   // wait for data to be updated before proceeding
export const userStatus = authState;   // wait for data to be updated before proceeding

export function form(){
    return `
    <div class="container mt-5 border p-4 bg-light rounded">
        <div class="row justify-content-center">
            <div class="col-md-6">
                <h1 class="mb-4 text-primary text-center">Recipe Form</h1>
                <p class="text-muted mb-4">Fill out the form below to create a new recipe.</p>

                <form onsubmit="event.preventDefault()">
                    <div class="mb-3">
                        <label for="title" class="form-label">Title</label>
                        <input type="text" class="form-control" id="title" name="title" required>
                    </div>
                    
                    <div class="mb-3">
                        <label for="instructions" class="form-label">Instructions</label>
                        <textarea class="form-control" id="instructions" name="instructions" rows="4" required></textarea>
                    </div>
                    
                    <div class="mb-3">
                        <label for="ingredients" class="form-label">Ingredients</label>
                        <textarea class="form-control" id="ingredients" name="ingredients" rows="4" required></textarea>
                    </div>
                    
                    <div class="mb-3">
                        <label for="date_created" class="form-label">Date Created</label>
                        <input type="date" class="form-control" id="date_created" name="date_created" required>
                    </div>
                    
                    <button type="submit" class="btn btn-primary" id="submitBtn">Add Recipe</button>
                </form>
            </div>
        </div>
    </div>
    `;
}

export function displayRecipes(){
        return `
        <div class="container mt-5 border p-4 bg-light rounded">
            <div class="row justify-content-center">
                <div class="col-md-8">

                <div id="recipesList">
                     ${emptyRecipe()}
                </div>
                    
                    <div class="mb-3 text-center">
                        <button  type="button" class="btn btn-success me-2" id="getRecipesBtn">Get Recipes</button>
                        <button type="button" class="btn btn-danger" id="deleteBtn">Delete</button>
                        <button type="button" class="btn btn-warning text-white" id="onSnapshotBtn">get real-time updates</button>
                    </div>
                    
                    <div id="recipesList">
                        <div class="list-group" id="recipes">
                            <!-- Recipes will be populated here -->
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
    }


     export function recipeCard(recipe){
        let data = ``;
        for(let element of recipe){
            data += `
            <div class="container mt-5 border p-4 bg-light rounded">
             <input type="checkbox" class="form-check-input recipe-check"  value="${element.id}">
                <div class="list-group-item p-3 mb-2 border rounded ">
                        <p><strong class="text-primary">Title:</strong> ${element.title}</p>
                        <p><strong class="text-primary">Instructions:</strong> ${element.instructions}</p>
                        <p><strong class="text-primary">Ingredients:</strong> ${element.ingredients}</p>
                        <p><strong class="text-primary">Date:</strong> ${element.date_created.toDate().toLocaleDateString()}</p>
                </div>
            </div>
        `
        }
        return data;
    }



    function emptyRecipe(){
    return`
        <div>
            <h1 class="mb-4 text-danger text-center fs-4">No recipes at the moment</h1>
        </div>`;
    }




// export function onSnapshotUI(){
//    console.log("real-time updates");
    
// }
export function authForm(){
    return `
    <div class="container mt-5 border p-4 bg-light rounded">
        <div class="row justify-content-center">
            <form class="col-md-6" id="authForm">
                <h1 class="mb-4 text-primary text-center">Authentication</h1>
                
                <div class="mb-3">
                    <label for="email" class="form-label">Email</label>
                    <input type="email" class="form-control" id="email" name="email" required>
                </div>
                
                <div class="mb-3">
                    <label for="password" class="form-label">Password</label>
                    <input type="password" class="form-control" id="password" name="password" required>
                </div>
                
                <div class="mb-3 text-center">
                    <button type="button" class="btn btn-primary me-2" id="signInBtn">Sign In</button>
                    <button type="button" class="btn btn-success me-2" id="logInBtn">Login</button>
                    <button type="button" class="btn btn-danger" id="signOutBtn">Sign Out</button>
                </div>
            </form>
        </div>
    </div>
    `;
}