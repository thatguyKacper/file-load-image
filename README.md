## Displaying Local Images

This pattern allows a user to select an image from their local filesystem and renders it on the page without uploading it to a server.

The process uses an `<input type="file" accept="image/*">` element. A `FileReader` instance reads the selected file, specifically using the `readAsDataURL()` method.

This method returns the image's data as a Base64-encoded string, formatted as a data URL (e.g., `data:image/png;base64,UHJldGV...`). When this data URL is assigned to the `src` attribute of an `<img>` element, the browser decodes the string and displays the image.