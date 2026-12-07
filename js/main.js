/* Final Project (INF651) -- Clifton Robertson Jr. */


// API URL

const url = "https://jsonplaceholder.typicode.com/";


// 1) createElemWithText
//    a. Receives up to 3 parameters
//    b. 1st parameter is the HTML element string name to be created (h1, p, button, etc)
//    c. Set a default value for the 1st parameter to “p”
//    d. 2nd parameter is the textContent of the element to be created
//    e. Default value of the 2nd parameter is an empty string.
//    f. 3rd parameter is a className if one is to be applied (optional)
//    g. Use document.createElement() to create the requested HTML element
//    h. Set the other desired element attributes.
//    i. Return the created element.

function createElemWithText(elementType = "p", elementText = "", className){
    const newElement = document.createElement(elementType);
    newElement.textContent = elementText;

    if(className){
        newElement.classList.add(className);
    }

    return newElement;
}


// 2) createSelectOptions
//    a. Reference the users API endpoint.
//    b. Obtain sample users JSON data for testing if needed.
//    c. Receives users JSON data as a parameter.
//    d. Return undefined if the parameter does not exist.
//    e. Loop through the users data.
//    f. Create an option element for each user.
//    g. Set the value of the option to the user's ID.
//    h. Set the textContent of the option to the user's name.
//    i. Return an array of the created option elements.

function createSelectOptions(users){
    if(!users) return;

    const userOptions = [];

    for(const user of users){
        const userOption = document.createElement("option");
        userOption.value = user.id;
        userOption.textContent = user.name;
        userOptions.push(userOption);
    }

    return userOptions;
}


// 3) toggleCommentSection
//    a. Receives postId as a parameter.
//    b. Select the section element with the matching data-post-id.
//    c. Check if the section element exists.
//    d. Create a temporary section element for testing if needed.
//    e. Toggle the hide class on the section element.
//    f. Return the section element.

function toggleCommentSection(postId){
    if(!postId) return;

    const commentSection = document.querySelector(
        `section[data-post-id="${postId}"]`
    );

    if(commentSection){
        commentSection.classList.toggle("hide");
    }

    return commentSection;
}


// 4) toggleCommentButton
//    a. Receives postId as a parameter.
//    b. Select the button element with the matching data-post-id.
//    c. If the textContent is "Show Comments", change it to "Hide Comments".
//    d. If the textContent is "Hide Comments", change it to "Show Comments".
//    e. A ternary statement may be used to change the textContent.
//    f. Return the button element.

function toggleCommentButton(postId){
    if(!postId) return;

    const commentButton = document.querySelector(
        `button[data-post-id="${postId}"]`
    );

    if(commentButton){
        if(commentButton.textContent === "Show Comments"){
            commentButton.textContent = "Hide Comments";
        }
        else if(commentButton.textContent === "Hide Comments"){
            commentButton.textContent = "Show Comments";
        }
    }

    return commentButton;
}


// 5) deleteChildElements
//    a. Receives parentElement as a parameter.
//    b. Define a variable named child using let and assign the lastElementChild.
//    c. Use a while loop to check if child exists.
//    d. Remove the child using removeChild().
//    e. Reassign child to the lastElementChild of the parentElement.
//    f. Return the parentElement.

function deleteChildElements(parentElement){
    if(!parentElement || !parentElement.tagName) return;

    let child = parentElement.lastElementChild;

    while(child){
        parentElement.removeChild(child);
        child = parentElement.lastElementChild;
    }

    return parentElement;
}


// 6) addButtonListeners
//    a. Select all button elements inside the main element.
//    b. Check if any button elements exist.
//    c. Loop through the NodeList of buttons.
//    d. Retrieve the postId using the button's dataset.postId.
//    e. If postId exists, add a click event listener to the button.
//    f. Use an anonymous function as the event handler.
//    g. Call toggleComments() and pass the event and postId.
//    h. Return the NodeList of buttons.
//    i. Testing depends on the toggleComments function in question 17.

function addButtonListeners(){
    const postButtons = document.querySelectorAll("main button");

    if(postButtons.length > 0){
        for(const commentButton of postButtons){
            const postId = commentButton.dataset.postId;

            if(postId && !commentButton.commentListener){
                commentButton.commentListener = function(event){
                    toggleComments(event, postId);
                };

                commentButton.addEventListener(
                    "click", commentButton.commentListener, false
                );
            }
        }
    }

    return postButtons;
}


// 7) removeButtonListeners
//    a. Select all button elements inside the main element.
//    b. Loop through the NodeList of buttons.
//    c. Retrieve the postId from the button's dataset.
//    d. If postId exists, remove the click event listener.
//    e. Use similar code to the addButtonListeners function.
//    f. Return the NodeList of buttons.

function removeButtonListeners(){
    const postButtons = document.querySelectorAll("main button");

    for(const commentButton of postButtons){
        const postId = commentButton.dataset.postId;

        if(postId && commentButton.commentListener){
            commentButton.removeEventListener(
                "click", commentButton.commentListener, false
            );

            delete commentButton.commentListener;
        }
    }

    return postButtons;
}


// 8) createComments
//    a. Requires the createElemWithText function.
//    b. Receives comments JSON data as a parameter.
//    c. Create a document fragment.
//    d. Loop through the comments data.
//    e. Complete the following steps for each comment.
//    f. Create an article element.
//    g. Create an h3 element containing the comment name.
//    h. Create a p element containing the comment body.
//    i. Create a p element containing "From: " followed by the comment email.
//    j. Append the created elements to the article.
//    k. Append the article to the document fragment.
//    l. Return the document fragment.

function createComments(comments){
    if(!comments) return;

    const commentFragment = document.createDocumentFragment();

    for(const comment of comments){
        const commentArticle = document.createElement("article");
        const commentTitle = createElemWithText("h3", comment.name);
        const commentBody = createElemWithText("p", comment.body);
        const commentEmail = createElemWithText("p", `From: ${comment.email}`);

        commentArticle.append(commentTitle, commentBody, commentEmail);
        commentFragment.append(commentArticle);
    }

    return commentFragment;
}


// 9) populateSelectMenu
//    a. Requires the createSelectOptions function.
//    b. Receives users JSON data as a parameter.
//    c. Select the select element with the ID of selectMenu.
//    d. Call createSelectOptions and pass the users data.
//    e. Store the returned array of option elements.
//    f. Loop through the array and append each option to the select element.
//    g. Return the select element.

function populateSelectMenu(users){
    if(!users) return;

    const userMenu = document.getElementById("selectMenu");
    const userOptions = createSelectOptions(users);

    for(const userOption of userOptions){
        userMenu.append(userOption);
    }

    return userMenu;
}


// 10) getUsers
//     a. Reference the JSONPlaceholder users API endpoint.
//     b. Create an async function.
//     c. Use a try/catch block.
//     d. Use fetch() to request the users data.
//     e. Use await to receive the response and JSON data.
//     f. Return the JSON data.

async function getUsers(){
    try{
        const response = await fetch(url + "users");
        const data = await response.json();
        return data;
    }
    catch(error){
        console.log(error);
    }
}


// 11) getUserPosts
//     a. Receives userId as a parameter.
//     b. Reference the API endpoint for a specific user's posts.
//     c. Create an async function.
//     d. Use a try/catch block.
//     e. Use fetch() to request the user's posts.
//     f. Use await to receive the response and JSON data.
//     g. Return the JSON data.

async function getUserPosts(userId){
    if(!userId) return;

    try{
        const response = await fetch(url + "users/" + userId + "/posts");
        const data = await response.json();
        return data;
    }
    catch(error){
        console.log(error);
    }
}


// 12) getUser
//     a. Receives userId as a parameter.
//     b. Reference the API endpoint for a specific user.
//     c. Create an async function.
//     d. Use a try/catch block.
//     e. Use fetch() to request the user's data.
//     f. Use await to receive the response and JSON data.
//     g. Return the JSON data.

async function getUser(userId){
    if(!userId) return;

    try{
        const response = await fetch(url + "users/" + userId);
        const data = await response.json();
        return data;
    }
    catch(error){
        console.log(error);
    }
}


// 13) getPostComments
//     a. Receives postId as a parameter.
//     b. Reference the API endpoint for a specific post's comments.
//     c. Create an async function.
//     d. Use a try/catch block.
//     e. Use fetch() to request the post's comments.
//     f. Use await to receive the response and JSON data.
//     g. Return the JSON data.

async function getPostComments(postId){
    if(!postId) return;

    try{
        const response = await fetch(url + "posts/" + postId + "/comments");
        const data = await response.json();
        return data;
    }
    catch(error){
        console.log(error);
    }
}


// 14) displayComments
//     a. Requires the getPostComments and createComments functions.
//     b. Create an async function.
//     c. Receives postId as a parameter.
//     d. Create a section element.
//     e. Set the dataset.postId attribute of the section.
//     f. Add the comments and hide classes to the section.
//     g. Await getPostComments and assign the returned data to comments.
//     h. Pass comments to createComments and store the returned fragment.
//     i. Append the fragment to the section.
//     j. Return the section.

async function displayComments(postId){
    if(!postId) return;

    const section = document.createElement("section");
    section.dataset.postId = postId;
    section.classList.add("comments", "hide");

    const comments = await getPostComments(postId);
    const fragment = createComments(comments);

    section.append(fragment);

    return section;
}


// 15) createPosts
//     a. Requires createElemWithText, getUser, and displayComments.
//     b. Create an async function.
//     c. Receives posts JSON data as a parameter.
//     d. Create a document fragment.
//     e. Loop through the posts data.
//     f. Complete the following steps for each post.
//     g. Create an article element.
//     h. Create an h2 element containing the post title.
//     i. Create a p element containing the post body.
//     j. Create a p element containing "Post ID: " followed by the post ID.
//     k. Await getUser using the post's userId and assign the data to author.
//     l. Create a p element containing the author name and company name.
//     m. Create a p element containing the company's catchPhrase.
//     n. Create a button element with the textContent "Show Comments".
//     o. Set the button's dataset.postId to the post ID.
//     p. Append the created elements to the article.
//     q. Await displayComments using the post ID and store the section.
//     r. Append the section to the article.
//     s. Append the article to the document fragment.
//     t. Return the document fragment.

async function createPosts(posts){
    if(!posts) return;

    const postFragment = document.createDocumentFragment();

    for(const post of posts){
        const postArticle = document.createElement("article");
        const postTitle = createElemWithText("h2", post.title);
        const postBody = createElemWithText("p", post.body);
        const postNumber = createElemWithText("p", `Post ID: ${post.id}`);

        const author = await getUser(post.userId);

        const authorDetails = createElemWithText(
            "p", `Author: ${author.name} with ${author.company.name}`
        );

        const companyPhrase = createElemWithText(
            "p", author.company.catchPhrase
        );

        const commentButton = createElemWithText("button", "Show Comments");
        commentButton.dataset.postId = post.id;

        postArticle.append(
            postTitle,
            postBody,
            postNumber,
            authorDetails,
            companyPhrase,
            commentButton
        );

        const section = await displayComments(post.id);

        postArticle.append(section);
        postFragment.append(postArticle);
    }

    return postFragment;
}


// 16) displayPosts
//     a. Requires the createPosts and createElemWithText functions.
//     b. Create an async function.
//     c. Receives posts JSON data as a parameter.
//     d. Select the main element.
//     e. Define a variable named element.
//        i. If posts exists, await createPosts and assign the returned fragment.
//        ii. Otherwise, create the default paragraph from the original HTML.
//        iii. A ternary statement may be used instead of if/else.
//     f. Append element to the main element.
//     g. Return element.

async function displayPosts(posts){
    const mainContent = document.querySelector("main");
    let element;

    if(posts){
        element = await createPosts(posts);
    }
    else{
        element = createElemWithText("p", "Select an Employee to display their posts.", "default-text");
    }

    mainContent.append(element);

    return element;
}


// 17) toggleComments
//     a. Requires toggleCommentSection and toggleCommentButton.
//     b. Receives event and postId as parameters.
//     c. Set event.target.listener to true for testing.
//     d. Call toggleCommentSection and pass postId.
//     e. Store the returned section in a variable named section.
//     f. Call toggleCommentButton and pass postId.
//     g. Store the returned button in a variable named button.
//     h. Return an array containing section and button.

function toggleComments(event, postId){
    if(!event || !event.target || !postId) return;

    event.target.listener = true;

    const section = toggleCommentSection(postId);
    const button = toggleCommentButton(postId);

    return [section, button];
}


// 18) refreshPosts
//     a. Requires removeButtonListeners, deleteChildElements,
//        displayPosts, and addButtonListeners.
//     b. Create an async function.
//     c. Receives posts JSON data as a parameter.
//     d. Call removeButtonListeners.
//     e. Assign the returned NodeList to removeButtons.
//     f. Call deleteChildElements and pass the main element.
//     g. Assign the returned element to main.
//     h. Await displayPosts and pass the posts data.
//     i. Assign the returned value to fragment.
//     j. Call addButtonListeners.
//     k. Assign the returned NodeList to addButtons.
//     l. Return an array containing removeButtons, main, fragment, and addButtons.

async function refreshPosts(posts){
    if(!posts) return;

    const removeButtons = removeButtonListeners();

    const main = deleteChildElements(document.querySelector("main"));

    const fragment = await displayPosts(posts);

    const addButtons = addButtonListeners();

    return [removeButtons, main, fragment, addButtons];
}


// 19) selectMenuChangeEventHandler
//     a. Requires the getUserPosts and refreshPosts functions.
//     b. Create an async function.
//     c. Receives event as a parameter.
//     d. Disable the select menu.
//     e. Assign event.target.value to userId with a fallback value of 1.
//     f. Await getUserPosts and pass userId.
//     g. Assign the returned data to posts.
//     h. Await refreshPosts and pass posts.
//     i. Assign the returned array to refreshPostsArray.
//     j. Enable the select menu.
//     k. Return an array containing userId, posts, and refreshPostsArray.

async function selectMenuChangeEventHandler(event){
    if(!event) return;

    const userMenu = document.getElementById("selectMenu");
    userMenu.disabled = true;

    const userId = Number(event?.target?.value) || 1;

    const posts = await getUserPosts(userId);
    const refreshPostsArray = await refreshPosts(posts);

    userMenu.disabled = false;

    return [userId, posts, refreshPostsArray];
}


// 20) initPage
//     a. Requires the getUsers and populateSelectMenu functions.
//     b. Create an async function.
//     c. Does not receive any parameters.
//     d. Await getUsers.
//     e. Assign the returned data to users.
//     f. Call populateSelectMenu and pass users.
//     g. Assign the returned select element to select.
//     h. Return an array containing users and select.

async function initPage(){
    const users = await getUsers();
    const select = populateSelectMenu(users);

    return [users, select];
}


// 21) initApp
//     a. Requires initPage and selectMenuChangeEventHandler.
//     b. Call initPage.
//     c. Select the select element with the ID of selectMenu.
//     d. Add a change event listener to the select element.
//     e. Use selectMenuChangeEventHandler as the event handler.
//     f. Does not return a value.

function initApp(){
    initPage();

    const userMenu = document.getElementById("selectMenu");

    userMenu.addEventListener("change", selectMenuChangeEventHandler, false);
}


// Add a DOMContentLoaded event listener to the document.
// Use initApp as the event handler.

document.addEventListener("DOMContentLoaded", initApp);
