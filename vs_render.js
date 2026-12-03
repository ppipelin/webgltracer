window.shaders = window.shaders || {};
window.shaders.vs_render = /* glsl */ `#version 300 es
precision mediump float;

in vec2 i_vertex;
out vec2 v_texCoord;

void main(void)
{
	v_texCoord = i_vertex * 0.5 + 0.5;
	gl_Position = vec4(i_vertex, 0.0, 1.0);
}
`;
