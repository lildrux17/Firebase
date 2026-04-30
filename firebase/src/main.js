
import { deleteData, signIn } from "./firebase";
import { displayRecipes, form, recipeCard, recipes, addRecipe, deleteRecipe, snapshot, updateRecipes, authForm,logOutUser, userStatus} from "./form";
import { signUpUser,  } from "./form";
import 'bootstrap/dist/css/bootstrap.min.css';

document.querySelector('#app').innerHTML = `
  ${form()}
  ${displayRecipes()}
  ${snapshot()}
  ${updateRecipes()}
  ${authForm()}
  ${userStatus()}
  `;

document.addEventListener('click', async (e) => {

    if(e.target.id === "getRecipesBtn"){
      document.querySelector('#recipesList').innerHTML = await recipeCard(recipes);
    }

    if(e.target.id === "submitBtn"){
      e.preventDefault();
       let recipe = {
        title: document.querySelector('#title').value,
        instructions: document.querySelector('#instructions').value,
        ingredients: document.querySelector('#ingredients').value,
        date_created: new Date(document.querySelector('#date_created').value)
      }
      console.log(recipe);
      await addRecipe(recipe);
      document.querySelector('form').reset();
      }


    if(e.target.id === "deleteBtn"){
        e.preventDefault();
        let checked = document.querySelectorAll(".recipe-check:checked");
        console.log(checked);

        for(let check of checked){
            await deleteRecipe(check.value);
        }
      }

    if(e.target.id === "signInBtn"){
        e.preventDefault();
        let email = document.querySelector('#email').value;
        let password = document.querySelector('#password').value;
        console.log(email,password);
        // await signIn(email,password);
          await signUpUser(email,password);
        document.querySelector("#authForm").reset();
      }
      

      if(e.target.id==="signOutBtn"){
        e.preventDefault();
        logOutUser();
        console.log("Log in user");

      }

      if(e.target.id==="logInBtn"){
        e.preventDefault();
        let email = document.querySelector('#email').value;
        let password = document.querySelector('#password').value;
        await logOutUser(email,password);
        console.log("Log out user");
      } 
});