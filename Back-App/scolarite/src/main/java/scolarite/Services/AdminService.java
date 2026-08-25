package scolarite.Services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scolarite.Models.Admin;
import scolarite.Repositories.AdminRepositorie;

@Service
@Transactional
public class AdminService {
	@Autowired
	AdminRepositorie adminrepositorie;
	
	
	public Admin Ajout(Admin admin) {
		return adminrepositorie.save(admin);
	}
	
	public Admin login(String email) {
		return adminrepositorie.findByEmail(email);
	}
	
		public List<Admin> Afficher() {
			return (List<Admin>) adminrepositorie.findAll();
		}

}
