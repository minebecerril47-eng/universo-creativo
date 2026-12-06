extends Node3D
# ESCORZALUZ — © 2026 Minerva Becerril Escorza. Todos los derechos reservados.
var hero: CharacterBody3D
var camera: Camera3D
var gems: Array[MeshInstance3D] = []
var collected := 0
var label: Label
var altar: MeshInstance3D
var yaw := 0.0
var rng := RandomNumberGenerator.new()
func mat(c: Color, glow: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = 0.68
	if glow > 0.0:
		m.emission_enabled = true
		m.emission = c
		m.emission_energy_multiplier = glow
	return m
func mesh_at(parent: Node3D, shape: Mesh, p: Vector3, material: Material) -> MeshInstance3D:
	var n := MeshInstance3D.new()
	n.mesh = shape
	n.material_override = material
	parent.add_child(n)
	n.position = p
	return n
func ball(parent: Node3D, p: Vector3, r: float, color: Color, stretch: Vector3 = Vector3.ONE) -> MeshInstance3D:
	var s := SphereMesh.new()
	s.radius = r
	s.height = r * 2
	var n := mesh_at(parent,s,p,mat(color))
	n.scale = stretch
	return n
func box(parent: Node3D,p: Vector3,size: Vector3,color: Color) -> MeshInstance3D:
	var b := BoxMesh.new()
	b.size = size
	return mesh_at(parent,b,p,mat(color))
func crystal(p: Vector3) -> MeshInstance3D:
	var c := PrismMesh.new()
	c.size = Vector3(0.65,1.2,0.65)
	var n := mesh_at(self,c,p,mat(Color("#ce8bff"),1.4))
	return n
func _ready() -> void:
	rng.seed = 1707
	var env := WorldEnvironment.new()
	var e := Environment.new()
	e.background_mode = Environment.BG_COLOR
	e.background_color = Color("#80cde9")
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color("#d5c5fa")
	e.ambient_light_energy = 0.8
	env.environment = e
	add_child(env)
	var sun := DirectionalLight3D.new()
	add_child(sun)
	sun.rotation_degrees = Vector3(-48,-35,0)
	sun.light_color = Color("#fff1c2")
	sun.light_energy = 1.3
	sun.shadow_enabled = true
	var ground := StaticBody3D.new()
	add_child(ground)
	box(ground,Vector3(0,-0.6,0),Vector3(68,1,68),Color("#327f69"))
	var collision := CollisionShape3D.new()
	var ground_shape := BoxShape3D.new()
	ground_shape.size = Vector3(68,1,68)
	collision.shape = ground_shape
	ground.add_child(collision)
	collision.position.y = -0.6
	for i in range(85):
		var x := rng.randf_range(-30,30)
		var z := rng.randf_range(-30,30)
		if abs(x)<5 and abs(z)<5: continue
		if abs(x)<5 and z < -10: continue
		var h := rng.randf_range(2.5,5.5)
		var trunk := CylinderMesh.new()
		trunk.top_radius = 0.17
		trunk.bottom_radius = 0.35
		trunk.height = h
		mesh_at(self,trunk,Vector3(x,h/2,z),mat(Color("#71536c")))
		var color := Color("#956ad8") if i%3 == 0 else Color("#59c6a4")
		ball(self,Vector3(x,h,z),1.6,color,Vector3(1,1.3,1))
		ball(self,Vector3(x+0.8,h-0.6,z+0.5),1.1,color.lightened(0.15))
	for i in range(100):
		var p := Vector3(rng.randf_range(-30,30),0.12,rng.randf_range(-30,30))
		ball(self,p,0.13,Color("#ffb5df") if i%2==0 else Color("#ffe38b"))
	for i in range(12):
		var angle := i*TAU/12
		gems.append(crystal(Vector3(cos(angle)*11,0.9,sin(angle)*11)))
	altar = box(self,Vector3(0,1,-20),Vector3(4,2,4),Color("#d9ae66"))
	for i in range(4):
		var x := -2.0 if i%2==0 else 2.0
		var z := -22.0 if i<2 else -18.0
		box(self,Vector3(x,2.8,z),Vector3(0.45,5.6,0.45),Color("#fff0c9"))
	var crown := crystal(Vector3(0,4.2,-20))
	crown.scale = Vector3(2,2,2)
	hero = CharacterBody3D.new()
	add_child(hero)
	hero.position = Vector3(0,0.05,0)
	var cs := CollisionShape3D.new()
	var cap := CapsuleShape3D.new()
	cap.radius = 0.38
	cap.height = 1.6
	cs.shape = cap
	hero.add_child(cs)
	cs.position.y = 0.8
	var robe := CylinderMesh.new()
	robe.top_radius = 0.3
	robe.bottom_radius = 0.52
	robe.height = 0.9
	mesh_at(hero,robe,Vector3(0,0.65,0),mat(Color("#da629c")))
	ball(hero,Vector3(0,1.4,0),0.3,Color("#f4c69e"))
	ball(hero,Vector3(0,1.53,0.03),0.32,Color("#49345e"),Vector3(1,0.7,1))
	camera = Camera3D.new()
	add_child(camera)
	camera.current = true
	var ui := CanvasLayer.new()
	add_child(ui)
	label = Label.new()
	ui.add_child(label)
	label.position = Vector2(24,24)
	label.add_theme_font_size_override("font_size",24)
	label.add_theme_color_override("font_outline_color",Color("#172039"))
	label.add_theme_constant_override("outline_size",6)
	update_hud()
func update_hud() -> void:
	label.text = "ESCORZALUZ | Cristales / Crystals: %d / 12\nWASD · Flechas / Arrows · Q / E: cámara / camera" % collected
func _physics_process(delta: float) -> void:
	if Input.is_physical_key_pressed(KEY_Q): yaw += delta*1.7
	if Input.is_physical_key_pressed(KEY_E): yaw -= delta*1.7
	var direction := Vector3.ZERO
	if Input.is_physical_key_pressed(KEY_W) or Input.is_physical_key_pressed(KEY_UP): direction.z -= 1
	if Input.is_physical_key_pressed(KEY_S) or Input.is_physical_key_pressed(KEY_DOWN): direction.z += 1
	if Input.is_physical_key_pressed(KEY_A) or Input.is_physical_key_pressed(KEY_LEFT): direction.x -= 1
	if Input.is_physical_key_pressed(KEY_D) or Input.is_physical_key_pressed(KEY_RIGHT): direction.x += 1
	direction = direction.normalized().rotated(Vector3.UP,yaw)
	hero.velocity = Vector3(direction.x*5.5,hero.velocity.y-delta*20,direction.z*5.5)
	hero.move_and_slide()
	hero.position.x = clampf(hero.position.x,-31,31)
	hero.position.z = clampf(hero.position.z,-31,31)
	var offset := Vector3(0,5.5,8).rotated(Vector3.UP,yaw)
	camera.position = camera.position.lerp(hero.position+offset,1.0-exp(-delta*7))
	camera.look_at(hero.position+Vector3(0,1.1,0))
	for gem in gems.duplicate():
		gem.rotate_y(delta)
		if hero.position.distance_to(gem.position)<1.6:
			gems.erase(gem)
			gem.queue_free()
			collected += 1
			update_hud()
	if collected == 12 and hero.position.distance_to(Vector3(0,0,-20))<4:
		altar.material_override = mat(Color("#ffe08a"),1.5)
		label.text = "ESCORZALUZ — ¡Santuario restaurado! / Sanctuary restored!"
