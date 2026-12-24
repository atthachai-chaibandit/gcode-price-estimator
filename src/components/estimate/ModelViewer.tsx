"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { ThreeMFLoader } from "three/examples/jsm/loaders/3MFLoader.js";
import { ErrorText } from "@/src/style/uploadbox_style";

const material = new THREE.MeshStandardMaterial({ color: "#7fb2ff" });

// อ่านไฟล์ในเครื่องผู้ใช้ให้เป็นวัตถุ 3 มิติ
async function loadObject(file: File): Promise<THREE.Object3D> {
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (ext === "stl")
    return new THREE.Mesh(
      new STLLoader().parse(await file.arrayBuffer()),
      material,
    );

  const group =
    ext === "obj"
      ? new OBJLoader().parse(await file.text())
      : new ThreeMFLoader().parse(await file.arrayBuffer());
  group.traverse((child) => {
    if (child instanceof THREE.Mesh) child.material = material;
  });
  return group;
}

export default function ModelViewer({
  file,
  errorText,
}: {
  file: File;
  errorText: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState<File | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    let stopped = false;

    const width = box.clientWidth;
    const height = 320;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 10000);
    camera.up.set(0, 0, 1); // ไฟล์ 3D print ให้แกน Z ชี้ขึ้น

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    box.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight("#ffffff", "#334466", 2));
    const sun = new THREE.DirectionalLight("#ffffff", 1.5);
    sun.position.set(1, -1, 2);
    scene.add(sun);

    const controls = new OrbitControls(camera, renderer.domElement);
    renderer.setAnimationLoop(() => {
      controls.update();
      renderer.render(scene, camera);
    });

    loadObject(file)
      .then((object) => {
        if (stopped) return;
        // จัดโมเดลไว้กลางจอ แล้วถอยกล้องตามขนาด
        const bounds = new THREE.Box3().setFromObject(object);
        object.position.sub(bounds.getCenter(new THREE.Vector3()));
        const r = bounds.getSize(new THREE.Vector3()).length() / 2;
        camera.position.set(r * 1.8, -r * 1.8, r * 1.4);
        camera.near = r / 100;
        camera.far = r * 100;
        camera.updateProjectionMatrix();
        scene.add(object);
      })
      .catch(() => !stopped && setFailed(file));

    return () => {
      stopped = true;
      renderer.setAnimationLoop(null);
      controls.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [file]);

  return (
    <>
      <div ref={boxRef} style={{ width: "100%", height: 320, marginTop: 16 }} />
      {failed === file && <ErrorText>{errorText}</ErrorText>}
    </>
  );
}
