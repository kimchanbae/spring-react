package backend.api.users.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import backend.api.users.dto.UserResponse;
import backend.api.users.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {
	
	private final UserService userService;
	
	public UserController(UserService userService) {
		this.userService = userService;
	}
	
	/* 목록 조회 */
	@GetMapping
	public List<UserResponse> list(@RequestParam(required = false) String q) {
		List<UserResponse> users = userService.list(q);
		return users;
	}
	
	/* 단건 조회 */
	@GetMapping("/{id}")
	public Map<String, Object> postList(@RequestBody Map paramMap) {
		Map<String, Object> map = new HashMap<>(); 
		
		return map;
	}
	
	/* 등록 */
	@PostMapping
	public Map<String, Object> save(@RequestBody Map paramMap) {
		Map<String, Object> resMap = new HashMap<>();
		
		try {
			
		} catch (Exception e) {
			// TODO: handle exception
			resMap.put("message", e.getMessage());
		}
		
		return resMap;
	}
	
	/* 수정 */
	@PutMapping("/{id}")
	public Map<String, Object> getView(@RequestParam Map paramMap) {
		Map<String, Object> map = new HashMap<>(); 
		
		return map;
	}
	
	/* 삭제 */
	@DeleteMapping("/{id}")
	public Map<String, Object> postView(@RequestBody Map paramMap) {
		Map<String, Object> map = new HashMap<>(); 
		
		return map;
	}
	
}
