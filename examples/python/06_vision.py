"""
Vision (Image Analysis) Example

Demonstrates how to send images to Claude for analysis.
Claude can analyze images from:
- Base64 encoded data
- URLs

Supported formats: JPEG, PNG, GIF, WebP

Prerequisites:
    pip install anthropic

Usage:
    export ANTHROPIC_API_KEY="your-api-key"
    python 06_vision.py

Expected Output:
    Claude's analysis of the images
"""

from anthropic import Anthropic
import base64
from pathlib import Path


def analyze_image_from_url():
    """Analyze an image from a URL."""
    client = Anthropic()

    # Using a sample image URL (this is a placeholder - use a real image URL)
    # Note: Not all URLs work due to access restrictions
    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=1024,
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "image",
                        "source": {
                            "type": "url",
                            "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/PNG_transparency_demonstration_1.png/300px-PNG_transparency_demonstration_1.png"
                        }
                    },
                    {
                        "type": "text",
                        "text": "What do you see in this image? Describe it in detail."
                    }
                ]
            }
        ]
    )

    print("Image Analysis (from URL):")
    print("-" * 50)
    print(response.content[0].text)


def analyze_image_from_base64(image_path: str):
    """Analyze an image from a local file using base64 encoding."""
    client = Anthropic()

    # Read and encode the image
    path = Path(image_path)
    if not path.exists():
        print(f"Image not found: {image_path}")
        print("Creating a sample analysis with a placeholder description...")

        # Demo without actual image
        response = client.messages.create(
            model="claude-sonnet-4-5-20250929",
            max_tokens=256,
            messages=[
                {
                    "role": "user",
                    "content": "Describe what you might see in a typical Python code screenshot."
                }
            ]
        )
        print(response.content[0].text)
        return

    # Determine media type
    media_types = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".gif": "image/gif",
        ".webp": "image/webp"
    }
    media_type = media_types.get(path.suffix.lower(), "image/png")

    # Read and encode
    with open(path, "rb") as f:
        image_data = base64.standard_b64encode(f.read()).decode("utf-8")

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=1024,
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "image",
                        "source": {
                            "type": "base64",
                            "media_type": media_type,
                            "data": image_data
                        }
                    },
                    {
                        "type": "text",
                        "text": "Analyze this image in detail. Describe what you see."
                    }
                ]
            }
        ]
    )

    print(f"Image Analysis ({path.name}):")
    print("-" * 50)
    print(response.content[0].text)


def compare_images():
    """Compare multiple images in a single request."""
    client = Anthropic()

    print("Multiple Image Comparison Demo:")
    print("-" * 50)

    # Demo with text description since we don't have actual images
    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=512,
        messages=[
            {
                "role": "user",
                "content": """If I showed you two images:
Image 1: A simple flowchart showing a basic if-else logic
Image 2: A complex flowchart with multiple decision points and loops

How would you compare them in terms of complexity and readability?"""
            }
        ]
    )

    print(response.content[0].text)


def image_to_code():
    """Extract or generate code from an image description."""
    client = Anthropic()

    print("\nImage to Code Demo:")
    print("-" * 50)

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=1024,
        messages=[
            {
                "role": "user",
                "content": """Imagine you're looking at a wireframe sketch showing:
- A header with a logo on the left and navigation links on the right
- A hero section with a large title, subtitle, and a call-to-action button
- A 3-column feature section below

Generate the HTML and CSS code for this layout."""
            }
        ]
    )

    print(response.content[0].text)


def analyze_chart():
    """Demonstrate chart analysis capabilities."""
    client = Anthropic()

    print("\nChart Analysis Demo:")
    print("-" * 50)

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=512,
        messages=[
            {
                "role": "user",
                "content": """If you were analyzing a bar chart that showed:
- Q1: $150,000 revenue
- Q2: $180,000 revenue
- Q3: $165,000 revenue
- Q4: $220,000 revenue

What insights would you provide about this data?"""
            }
        ]
    )

    print(response.content[0].text)


def build_image_message(images: list, text: str) -> dict:
    """
    Helper function to build a message with multiple images.

    Args:
        images: List of dicts with 'type' ('url' or 'base64') and 'data' (URL or path)
        text: The text prompt to accompany the images

    Returns:
        A properly formatted message dict
    """
    content = []

    for img in images:
        if img["type"] == "url":
            content.append({
                "type": "image",
                "source": {
                    "type": "url",
                    "url": img["data"]
                }
            })
        elif img["type"] == "base64":
            # Read file and encode
            path = Path(img["data"])
            if path.exists():
                with open(path, "rb") as f:
                    image_data = base64.standard_b64encode(f.read()).decode("utf-8")

                media_type = {
                    ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
                    ".png": "image/png", ".gif": "image/gif",
                    ".webp": "image/webp"
                }.get(path.suffix.lower(), "image/png")

                content.append({
                    "type": "image",
                    "source": {
                        "type": "base64",
                        "media_type": media_type,
                        "data": image_data
                    }
                })

    content.append({"type": "text", "text": text})

    return {"role": "user", "content": content}


def main():
    print("=== Vision Examples ===\n")

    print("1. Analyzing image from URL:")
    try:
        analyze_image_from_url()
    except Exception as e:
        print(f"URL analysis failed (may be blocked): {e}")

    print("\n" + "=" * 60 + "\n")

    print("2. Comparing images:")
    compare_images()

    print("\n" + "=" * 60 + "\n")

    print("3. Image to code:")
    image_to_code()

    print("\n" + "=" * 60 + "\n")

    print("4. Chart analysis:")
    analyze_chart()

    print("\n" + "=" * 60)
    print("\nNote: For production use with actual images:")
    print("- Use analyze_image_from_base64('path/to/image.png') for local files")
    print("- Use the build_image_message() helper for complex multi-image requests")
    print("- Maximum image size: 20MB per image")
    print("- Supported formats: JPEG, PNG, GIF, WebP")


if __name__ == "__main__":
    main()
