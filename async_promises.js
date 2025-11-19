function userData(userId){
      return new Promise((resolve, reject) => {
    
      if (userId > 0){
                resolve({
                    id: userId,
                    name: "Sibahle",
                    email: "siba@gmail.com",
                    registrationDate: "2025-01-01"
                }

                );
            }
            else{
                reject("The user ID is invalid")
            }
       

    });
}
    
function userPosts(userId){
    return new Promise((resolve, reject) =>{
       
            if (!userId || userId <= 0) {
                reject("Invalid userId");
                return;
            }

            resolve([
                { id: 1, title: "Facebook Post", content: "Beautiful flowers at Flower bay", userId: userId },
                { id: 2, title: "Tiktok Post", content: "Aura level is on 100!", userId: userId },
                { id: 3, title: "Instagram Post", content: "Catching flights not feelings", userId: userId }
            ]);
   });
}
function wait(ms=1000) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
    try{

    await wait(1500);
    const user = await userData(1);
    console.log("User data", user);

    await wait(2000);
    const post = await userPosts(1);
    console.log("User Posts", post);
    }
    catch(error){
        console.log("Error",error)
    }
}
run();function userData(userId){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0){
                resolve({
                    id: userId,
                    name: "Sibahle",
                    email: "siba@gmail.com",
                    registrationDate: "2025-01-01"
                });
            } else {
                reject("The user ID is invalid");
            }
        }, 1500);
    });
}

function userPosts(userId){
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            if (!userId || userId <= 0) {
                reject("Invalid userId");
                return;
            }

            resolve([
                { id: 1, title: "Facebook Post", content: "Beautiful flowers at Flower bay", userId },
                { id: 2, title: "Tiktok Post", content: "Aura level is on 100!", userId },
                { id: 3, title: "Instagram Post", content: "Catching flights not feelings", userId }
            ]);
        }, 1000);
    });
}

// TEMPLATE LITERAL HTML GENERATOR
function generateUserHTML(user) {
    return `
        <div>
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>Registered: ${user.registrationDate}</p>
        </div>
    `;
}

function getContent(userId) {
    return userData(userId)
        .then(user => {
            return userPosts(userId).then(posts => {
                return { user, posts };
            });
        })
        .catch(error => {
            console.log("Error:", error);
        });
}

async function getContentAsync(userId) {
    try {
        console.log("Fetching user data...");
        const user = await userData(userId);

        console.log("Fetching user posts...");
        const posts = await userPosts(userId);

        console.log("Combining data...");
        return { user, posts };

    } catch (error) {
        console.log("Error:", error);
        return null;
    }
}

async function fetchMultipleUsers(userIds) {
    const promises = userIds.map(id =>
        userData(id).catch(err => {
            console.log(`Failed to fetch user ${id}:`, err);
            return null; 
        })
    );

    const results = await Promise.all(promises);

    return results.filter(user => user !== null);
}

async function fetchUsersWithPosts(userIds) {
    try {
        console.log("Fetching all users...");
        const users = await fetchMultipleUsers(userIds);

        console.log("Fetching posts for each user...");
        const postPromises = users.map(user =>
            userPosts(user.id).catch(err => {
                console.log(`Failed to fetch posts for user ${user.id}:`, err);
                return [];
            })
        );

        const allPosts = await Promise.all(postPromises);

        console.log("Combining user and post data...");
        return users.map((user, index) => ({
            user,
            posts: allPosts[index]
        }));

    } catch (error) {
        console.log("Unexpected error:", error);
        return [];
    }
}

async function runTests() {
    console.log("Test 1: Single User Fetch");
    const single = await getContentAsync(1);
    console.log(single);

    console.log("Test 2: Multiple Users");
    const multiple = await fetchMultipleUsers([1, 2, -1, 3]);
    console.log(multiple);

    console.log("Test 3: Users with their posts");
    const usersWithPosts = await fetchUsersWithPosts([1, 2, 0, 3]);
    console.log(usersWithPosts);

    console.log("Test 4: Error Handling");
    const errorTest = await getContentAsync(0);
    console.log(errorTest);

    console.log("Test 5: HTML Template Output");
    if (single?.user) {
        console.log(generateUserHTML(single.user));
    }
}

runTests();

