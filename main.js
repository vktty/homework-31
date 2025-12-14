// 1
async function getData(segment) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/${segment}`)
    const json = await response.json();
    if (response.ok) {
      console.log(json);
      return json;
    } else {
      console.log(response.status);
      return response.status;
    };

  } catch (error) {
    console.log(`Error: ${error}`)
    return error.message;
  }
}
// getData(`posts/1`);
// getData(`posts1`);

// 2
async function postData(segment, data) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/${segment}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    const json = await response.json();
    if (response.ok) {
      console.log(json);
      return json;
    } else {
      console.log(response.status);
      return response.status;
    };

  } catch (error) {
    console.log(`Error: ${error}`)
    return error.message;
  }
}

// postData('posts', {
//   title: 'Post',
//   body: 'I`m a post',
//   userId: 1,
// })

// 3
async function putData(id, data) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    const json = await response.json();
    if (response.ok) {
      console.log(json);
      return json;
    } else {
      console.log(`Error ${response.status}`);
      return response.status
    }
  }

  catch (error) {
    console.log(`Error: ${error}`)
    return error.message;
  }
}

// putData(11, {
//   title: 'Put',
//   body: 'I`m a put',
//   userId: 1,
// })

// 4
async function patchData(id, data) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    const json = await response.json();
    if (response.ok) {
      console.log(json);
      return json;
    } else {
      console.log(`Error ${response.status}`);
      return response.status
    }
  }
  catch (error) {
    console.log(`Error: ${error}`)
    return error.message;
  }
}

// patchData(121, {
//   title: 'Patch',
//   body: 'I`m a patch',
//   userId: 5,
// })

// 5
async function deleteData(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (response.ok) {
      console.log(`Post with id ${id} has been successfully deleted.`)
      return true;
    } else {
      console.log(`Failed to delete post with id ${id}. Status: ${response.status}`)
      return response.status
    }
  }
  catch (error) {
    console.log(`Error during deletion: ${error.message}`)
    return error.message;
  }
}

// deleteData(230)