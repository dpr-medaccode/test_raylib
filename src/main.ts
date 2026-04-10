import * as rl from "raylib";

const vec3 = (x: number, y: number, z: number): rl.Vector3 => new rl.Vector3(x, y, z);

const screenWidth = 800;
const screenHeight = 450;

if (import.meta.main) {

  rl.InitWindow(screenWidth, screenHeight, "raylib [core] example - 3d camera free");

  const camera = new rl.Camera3D({
    position: vec3(10.0, 10.0, 10.0),
    target: vec3(0.0, 0.0, 0.0),
    up: vec3(0.0, 1.0, 0.0),
    fovy: 45.0,
    projection: rl.CameraProjection.PERSPECTIVE,
  });

  const cubePosition = vec3(0.0, 0.0, 0.0);

  rl.DisableCursor();

  rl.SetTargetFPS(60);

  while (!rl.WindowShouldClose()) {

    rl.UpdateCamera(camera, rl.CameraMode.FREE);

    if (rl.IsKeyPressed(rl.KeyboardKey.Z)) {
      camera.target = vec3(0.0, 0.0, 0.0);
    }

    const dt = rl.GetFrameTime();

    if (rl.IsKeyDown(rl.KeyboardKey.W)) {
      cubePosition.x += 5 * dt;
    }

    rl.BeginDrawing();

    rl.ClearBackground(rl.RayWhite);

    rl.BeginMode3D(camera);

    rl.DrawCube(cubePosition, 2.0, 2.0, 2.0, rl.Red);
    rl.DrawCubeWires(cubePosition, 2.0, 2.0, 2.0, rl.Maroon);

    rl.DrawGrid(10, 1.0);

    rl.EndMode3D();

    rl.DrawRectangle(10, 10, 320, 93, rl.Fade(rl.SkyBlue, 0.5));
    rl.DrawRectangleLines(10, 10, 320, 93, rl.Blue);

    rl.DrawText("Free camera default controls:", 20, 20, 10, rl.Black);
    rl.DrawText("- Mouse Wheel to Zoom in-out", 40, 40, 10, rl.DarkGray);
    rl.DrawText("- Mouse Wheel Pressed to Pan", 40, 60, 10, rl.DarkGray);
    rl.DrawText("- Z to zoom to (0, 0, 0)", 40, 80, 10, rl.DarkGray);

    rl.EndDrawing();

  }

  rl.CloseWindow();

}



