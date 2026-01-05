import { test, expect } from '@playwright/test';

/**
 * Test Suite: API Testing Examples
 * Demonstrates REST API testing capabilities using Playwright
 */

const BASE_API_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API Testing - REST Endpoints', () => {
  
  test('@api @smoke TC21 - GET request - Fetch all users', async ({ request }) => {
    // Act
    const response = await request.get(`${BASE_API_URL}/users`);
    const users = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
    
    // Verify response structure
    expect(users[0]).toHaveProperty('id');
    expect(users[0]).toHaveProperty('name');
    expect(users[0]).toHaveProperty('email');
  });

  test('@api @regression TC22 - GET request - Fetch single user by ID', async ({ request }) => {
    // Arrange
    const userId = 1;

    // Act
    const response = await request.get(`${BASE_API_URL}/users/${userId}`);
    const user = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(user.id).toBe(userId);
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
    expect(user.email).toContain('@');
  });

  test('@api @regression TC23 - POST request - Create new post', async ({ request }) => {
    // Arrange
    const newPost = {
      title: 'Test Post from Automation',
      body: 'This is a test post created by automated test',
      userId: 1
    };

    // Act
    const response = await request.post(`${BASE_API_URL}/posts`, {
      data: newPost
    });
    const createdPost = await response.json();

    // Assert
    expect(response.status()).toBe(201);
    expect(createdPost.title).toBe(newPost.title);
    expect(createdPost.body).toBe(newPost.body);
    expect(createdPost.userId).toBe(newPost.userId);
    expect(createdPost).toHaveProperty('id');
  });

  test('@api @regression TC24 - PUT request - Update existing post', async ({ request }) => {
    // Arrange
    const postId = 1;
    const updatedPost = {
      id: postId,
      title: 'Updated Title',
      body: 'Updated body content',
      userId: 1
    };

    // Act
    const response = await request.put(`${BASE_API_URL}/posts/${postId}`, {
      data: updatedPost
    });
    const result = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(result.id).toBe(postId);
    expect(result.title).toBe(updatedPost.title);
    expect(result.body).toBe(updatedPost.body);
  });

  test('@api @regression TC25 - PATCH request - Partially update post', async ({ request }) => {
    // Arrange
    const postId = 1;
    const partialUpdate = {
      title: 'Partially Updated Title'
    };

    // Act
    const response = await request.patch(`${BASE_API_URL}/posts/${postId}`, {
      data: partialUpdate
    });
    const result = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(result.title).toBe(partialUpdate.title);
    expect(result).toHaveProperty('body'); // Other fields should still exist
  });

  test('@api @regression TC26 - DELETE request - Delete post', async ({ request }) => {
    // Arrange
    const postId = 1;

    // Act
    const response = await request.delete(`${BASE_API_URL}/posts/${postId}`);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('@api @regression TC27 - API response time validation', async ({ request }) => {
    // Act
    const startTime = Date.now();
    const response = await request.get(`${BASE_API_URL}/users`);
    const endTime = Date.now();
    const responseTime = endTime - startTime;

    // Assert
    expect(response.status()).toBe(200);
    expect(responseTime).toBeLessThan(3000); // Response should be under 3 seconds
  });

  test('@api @regression TC28 - Verify response headers', async ({ request }) => {
    // Act
    const response = await request.get(`${BASE_API_URL}/users`);

    // Assert
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
  });

  test('@api @regression TC29 - GET request with query parameters', async ({ request }) => {
    // Arrange
    const userId = 1;

    // Act
    const response = await request.get(`${BASE_API_URL}/posts`, {
      params: {
        userId: userId
      }
    });
    const posts = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(Array.isArray(posts)).toBeTruthy();
    
    // Verify all posts belong to the specified user
    posts.forEach((post: any) => {
      expect(post.userId).toBe(userId);
    });
  });

  test('@api @regression TC30 - Handle 404 Not Found error', async ({ request }) => {
    // Arrange
    const invalidUserId = 99999;

    // Act
    const response = await request.get(`${BASE_API_URL}/users/${invalidUserId}`);

    // Assert
    expect(response.status()).toBe(404);
    expect(response.ok()).toBeFalsy();
  });

  test('@api @regression TC31 - Validate data types in API response', async ({ request }) => {
    // Act
    const response = await request.get(`${BASE_API_URL}/users/1`);
    const user = await response.json();

    // Assert - Validate data types
    expect(typeof user.id).toBe('number');
    expect(typeof user.name).toBe('string');
    expect(typeof user.email).toBe('string');
    expect(typeof user.username).toBe('string');
  });

  test('@api @regression TC32 - Chain multiple API calls', async ({ request }) => {
    // Step 1: Get user
    const userResponse = await request.get(`${BASE_API_URL}/users/1`);
    const user = await userResponse.json();
    expect(userResponse.status()).toBe(200);

    // Step 2: Get posts for that user
    const postsResponse = await request.get(`${BASE_API_URL}/posts`, {
      params: { userId: user.id }
    });
    const posts = await postsResponse.json();
    expect(postsResponse.status()).toBe(200);

    // Step 3: Get comments for first post
    if (posts.length > 0) {
      const commentsResponse = await request.get(`${BASE_API_URL}/comments`, {
        params: { postId: posts[0].id }
      });
      const comments = await commentsResponse.json();
      expect(commentsResponse.status()).toBe(200);
      expect(Array.isArray(comments)).toBeTruthy();
    }
  });
});
